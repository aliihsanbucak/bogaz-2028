# Boğaz 2028 / K1 — yalnız modeller/ altında yazar. Blender 5.x, ek paket yok.
# Tüm yardımcıların koordinatları oyun uzayı: (X, Y yukarı, Z ileri).
# Blender'a (x, -z, y) dönüştürülür; glTF export_yup ile geri çevrilir.
import bpy, bmesh, math, json, base64, sys
from pathlib import Path
from mathutils import Vector, Matrix

ROOT = Path(__file__).resolve().parent.parent
PREVIEW = ROOT / 'onizleme'
GROUPS = {
    'tasitlar': ['otobus','minibus','taksi','helikopter','ucak','vapur','feribot'],
    'binalar': ['apartman_dar','apartman_genis','dukkanli_bina','gokdelen','ahsap_ev','villa'],
    'agaclar': ['cinar','cam','servi','palmiye','cali'],
    'insan': ['bas','sac_kisa','sac_uzun','govde_erkek','govde_kadin','ust_kol','alt_kol','el','ust_bacak','alt_bacak','ayakkabi']
}
PALETTES = {
 'tasitlar': {'Paint':(.91,.94,.93), 'Glass':(.045,.16,.23), 'Trim':(.025,.04,.06), 'Light':(1,.84,.42), 'RearLight':(.8,.045,.025), 'Chrome':(.65,.73,.77), 'Metal':(.16,.24,.29), 'Deck':(.42,.25,.12)},
 'binalar': {'Wall':(.76,.58,.37), 'Window':(.065,.22,.30), 'Frame':(.87,.85,.75), 'Roof':(.33,.10,.065), 'Balcony':(.19,.27,.29), 'Glass':(.11,.33,.40), 'Awning':(.08,.39,.33)},
 'agaclar': {'Bark':(.29,.15,.075), 'Leaf':(.13,.37,.16)},
 'insan': {'Skin':(.70,.40,.23), 'Shirt':(.085,.35,.45), 'Pants':(.065,.12,.21), 'Shoe':(.035,.045,.065), 'Hair':(.055,.029,.018), 'Eye':(.018,.026,.035)}
}
MATERIALS = {}

def g(v): return Vector((v[0], -v[2], v[1]))
def game(v): return (v.x, v.z, -v.y)

def clear(group=None, overrides=None):
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for m in list(bpy.data.materials): bpy.data.materials.remove(m)
    MATERIALS.clear()
    bpy.context.scene.unit_settings.system = 'METRIC'
    bpy.context.scene.unit_settings.scale_length = 1
    if group:
        palette = dict(PALETTES[group]); palette.update(overrides or {})
        for name, col in palette.items():
            m = bpy.data.materials.new(name); m.use_nodes = True
            m.diffuse_color = (*col,1)
            p = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
            p.inputs['Base Color'].default_value = (*col,1)
            p.inputs['Metallic'].default_value = .65 if name in ('Chrome','Metal') else (.22 if name in ('Glass','Window') else 0)
            p.inputs['Roughness'].default_value = .22 if name in ('Glass','Window','Chrome') else .65
            if name in ('Light','RearLight'):
                p.inputs['Emission Color'].default_value = (*col,1)
                p.inputs['Emission Strength'].default_value = .35
            MATERIALS[name] = m

def mesh(name, vertices, faces, material, smooth=False):
    me = bpy.data.meshes.new(name)
    me.from_pydata([g(v) for v in vertices], [], faces); me.update()
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces)); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    me.materials.append(MATERIALS[material])
    for p in me.polygons: p.use_smooth = smooth
    return ob

def box(name, size, center, material, bevel=0):
    x,y,z = (v/2 for v in size); a,b,c = center
    vs = [(a+sx*x,b+sy*y,c+sz*z) for sx,sy,sz in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]]
    ob = mesh(name,vs,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],material)
    if bevel:
        bm = bmesh.new(); bm.from_mesh(ob.data)
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=1, affect='EDGES')
        bm.to_mesh(ob.data); bm.free()
    return ob

def panel(name, size, center, material, axis='z'):
    # İnce yüzey detayları: çift taraflı quad; görünmeyen beş yüz taşınmaz.
    a,b,c=center; w,h=size[0]/2,size[1]/2
    vs=[(a-w,b-h,c),(a+w,b-h,c),(a+w,b+h,c),(a-w,b+h,c)] if axis=='z' else [(a,b-h,c-w),(a,b-h,c+w),(a,b+h,c+w),(a,b+h,c-w)]
    return mesh(name,vs,[(0,1,2,3)],material)

def ellipsoid(name, center, radius, material, seg=10, rings=6):
    vs = [(center[0],center[1]+radius[1],center[2])]
    for j in range(1,rings):
        p = math.pi*j/rings
        for i in range(seg):
            t = 2*math.pi*i/seg
            vs.append((center[0]+radius[0]*math.sin(p)*math.cos(t), center[1]+radius[1]*math.cos(p), center[2]+radius[2]*math.sin(p)*math.sin(t)))
    vs.append((center[0],center[1]-radius[1],center[2])); bottom=len(vs)-1
    fs = [(0,1+i,1+(i+1)%seg) for i in range(seg)]
    for j in range(rings-2):
        for i in range(seg):
            a=1+j*seg+i; b=1+j*seg+(i+1)%seg
            fs.append((a,b,b+seg,a+seg))
    fs += [(bottom,1+(rings-2)*seg+(i+1)%seg,1+(rings-2)*seg+i) for i in range(seg)]
    return mesh(name,vs,fs,material,True)

def rod(name, a, b, r1, r2, material, seg=8):
    direction = (Vector(b)-Vector(a)).normalized()
    ref = Vector((0,1,0)) if abs(direction.y)<.9 else Vector((1,0,0))
    u=direction.cross(ref).normalized(); v=direction.cross(u).normalized()
    vs=[]
    for p,r in [(a,r1),(b,r2)]:
        for i in range(seg):
            vs.append(Vector(p)+r*(u*math.cos(i*math.tau/seg)+v*math.sin(i*math.tau/seg)))
    fs=[tuple(range(seg-1,-1,-1)),tuple(range(seg,2*seg))]
    fs += [(i,(i+1)%seg,(i+1)%seg+seg,i+seg) for i in range(seg)]
    return mesh(name,vs,fs,material,True)

def prism(name, profile, width, material):
    # Yan profil: [(Z ileri, Y yükseklik)]; X boyunca genişletilir.
    n=len(profile); vs=[(s*width/2,y,z) for s in (-1,1) for z,y in profile]
    fs=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]
    fs += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    return mesh(name,vs,fs,material)

def hull(name, stations, material):
    # [(Z, yarı genişlik, taban Y, üst Y)] kesitleri; sivri baş/kıç.
    vs=[]
    for z,w,bot,top in stations:
        vs += [(-w,top,z),(-w*.72,bot,z),(w*.72,bot,z),(w,top,z)]
    fs=[(3,2,1,0),tuple(range(len(vs)-4,len(vs)))]
    for j in range(len(stations)-1):
        for i in range(4): fs.append((j*4+i,j*4+(i+1)%4,(j+1)*4+(i+1)%4,(j+1)*4+i))
    return mesh(name,vs,fs,material)

def pivot(ob, position):
    p=g(position)
    ob.data.transform(Matrix.Translation(-p)); ob.location=p
    ob['pivot_game'] = list(position)
    return ob

def join(name, objects=None, origin=(0,0,0)):
    objects = objects if objects is not None else [o for o in bpy.context.scene.objects if o.type=='MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects: o.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]; bpy.ops.object.join()
    ob=bpy.context.object; ob.name=name
    world=ob.matrix_world.copy(); ob.data.transform(world); ob.matrix_world=Matrix.Identity(4)
    # Birleşimde yinelenen malzeme yuvalarını tekilleştir.
    old=[m for m in ob.data.materials]; unique=list(dict.fromkeys(old))
    indices=[unique.index(old[p.material_index]) for p in ob.data.polygons]
    ob.data.materials.clear()
    for m in unique: ob.data.materials.append(m)
    for p,i in zip(ob.data.polygons,indices): p.material_index=i
    pivot(ob,origin)
    return ob

def empty(name, position):
    ob=bpy.data.objects.new(name,None); bpy.context.collection.objects.link(ob)
    ob.location=g(position); ob.empty_display_size=.16; ob['marker']='wheel_center'
    return ob

def wheels(width, front, rear, height):
    for label,x,z in [('FL',-width/2,front),('FR',width/2,front),('RL',-width/2,rear),('RR',width/2,rear)]:
        empty('Wheel_'+label,(x,height,z))

def export_model(kind, special=()):
    static=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.name not in special]
    if static: join(kind,static)
    if kind in GROUPS['agaclar']:
        low=min((o.matrix_world@v.co).z for o in bpy.context.scene.objects if o.type=='MESH' for v in o.data.vertices)
        for o in bpy.context.scene.objects:
            if o.type=='MESH': o.data.transform(Matrix.Translation((0,0,-low)))
    for ob in bpy.context.scene.objects:
        if ob.type!='MESH': continue
        bm=bmesh.new(); bm.from_mesh(ob.data)
        bmesh.ops.triangulate(bm,faces=list(bm.faces)); bm.to_mesh(ob.data); bm.free()
        ob.data.update()
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=str(ROOT/(kind+'.glb')),export_format='GLB',use_selection=True,export_yup=True,export_texcoords=False,export_normals=True,export_materials='EXPORT',export_extras=True,export_cameras=False,export_lights=False)

def package(group):
    data={name:base64.b64encode((ROOT/(name+'.glb')).read_bytes()).decode('ascii') for name in GROUPS[group]}
    text='// Boğaz 2028 / K1 · glTF 2.0 · metre · Y yukarı · +Z ileri\n'
    text+='// GLTFLoader.parse: Uint8Array.from(atob(veri), c => c.charCodeAt(0)).buffer\n'
    text+='window.'+group.upper()+'_GLB='+json.dumps(data,separators=(',',':'))+';\n'
    (ROOT/(group+'.js')).write_text(text,encoding='utf-8')

def preview(group):
    clear(); PREVIEW.mkdir(exist_ok=True)
    # Bağımsız GLB'ler tekrar içe aktarılır. Yalnız sunumda normalize edilir.
    count=len(GROUPS[group]); spacing=4.8 if group!='insan' else 2.25
    for i,kind in enumerate(GROUPS[group]):
        before=set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=str(ROOT/(kind+'.glb')))
        obs=[o for o in bpy.data.objects if o not in before]
        root=bpy.data.objects.new('Preview_'+kind,None); bpy.context.collection.objects.link(root)
        for o in obs:
            if o.parent is None: o.parent=root
        root.rotation_euler.z=math.radians(-32 if group=='tasitlar' else -18)
        bpy.context.view_layer.update()
        pts=[o.matrix_world@Vector(p) for o in obs if o.type=='MESH' for p in o.bound_box]
        lo=Vector(tuple(min(p[a] for p in pts) for a in range(3)))
        hi=Vector(tuple(max(p[a] for p in pts) for a in range(3)))
        maxh=4.9 if group!='insan' else 2.7
        scale=min((spacing*.86)/(hi.x-lo.x),maxh/(hi.z-lo.z),4.8/(hi.y-lo.y))
        root.scale=(scale,)*3
        root.location=((i-(count-1)/2)*spacing-(hi.x+lo.x)*.5*scale,-(hi.y+lo.y)*.5*scale,-lo.z*scale)
        # Animasyon işaretçileri render'a girmez.
        root['presentation_scale_only']=scale
    scene=bpy.context.scene
    # Workbench motorunun desteklenen tanımlayıcısını RNA'dan bul.
    engines=scene.render.bl_rna.properties['engine'].enum_items
    workbench=next((e.identifier for e in engines if 'WORKBENCH' in e.identifier),None)
    if workbench:
        scene.render.engine=workbench
        sh=scene.display.shading
        sh.light='STUDIO'; sh.color_type='MATERIAL'; sh.show_shadows=True; sh.show_cavity=True
        sh.cavity_type='BOTH'; sh.curvature_ridge_factor=1.25; sh.curvature_valley_factor=.85
        sh.background_type='WORLD'; scene.world.color=(.045,.065,.085)
        sh.show_object_outline=True; sh.object_outline_color=(.018,.025,.035)
    else:
        scene.render.engine=next(e.identifier for e in engines if 'EEVEE' in e.identifier)
        # Bu Blender kurulumunda yalnız EEVEE var; gerçek stüdyo ışıkları gerekir.
        world=scene.world; world.use_nodes=True
        bg=next(n for n in world.node_tree.nodes if n.type=='BACKGROUND')
        bg.inputs['Color'].default_value=(.028,.045,.065,1)
        bg.inputs['Strength'].default_value=.55
        for name,location,energy in [('Key',(-12,-18,25),2.8),('Fill',(15,-4,14),1.1),('Rim',(0,12,16),1.8)]:
            data=bpy.data.lights.new(name,'SUN'); data.energy=energy; data.angle=math.radians(18)
            ob=bpy.data.objects.new(name,data); bpy.context.collection.objects.link(ob)
            ob.location=location; ob.rotation_euler=(-Vector(location)).to_track_quat('-Z','Y').to_euler()
        scene.render.film_transparent=False
    # Kamera paralel bakar: tüm parçalar eşit okunabilir; fiziksel ölçek GLB'dedir.
    bpy.ops.object.camera_add(location=(0,-23,14))
    cam=bpy.context.object; target=Vector((0,0,1.45))
    cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO'; cam.data.ortho_scale=count*spacing+1.4; scene.camera=cam
    scene.render.resolution_x=1280; scene.render.resolution_y=720; scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='PNG'; scene.render.filepath=str(PREVIEW/(group+'.png'))
    # Etiketler kameraya paralel, model adları doğrudan entegrasyon anahtarıdır.
    def label(text,x,z,size):
        curve=bpy.data.curves.new('Label','FONT'); curve.body=text; curve.align_x='CENTER'; curve.size=size
        ob=bpy.data.objects.new('Label',curve); bpy.context.collection.objects.link(ob)
        ob.location=(x,-3,z); ob.rotation_euler=cam.rotation_euler
        m=bpy.data.materials.get('PreviewLabel') or bpy.data.materials.new('PreviewLabel')
        m.diffuse_color=(.77,.87,.9,1); m.use_nodes=True
        shader=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
        shader.inputs['Base Color'].default_value=(.77,.87,.9,1)
        shader.inputs['Emission Color'].default_value=(.77,.87,.9,1)
        shader.inputs['Emission Strength'].default_value=1
        curve.materials.append(m)
    for i,kind in enumerate(GROUPS[group]): label(kind,(i-(count-1)/2)*spacing,-.8,.22 if group=='insan' else .34)
    title={'tasitlar':'BOĞAZ 2028  /  TAŞITLAR','binalar':'BOĞAZ 2028  /  İSTANBUL YAPILARI','agaclar':'BOĞAZ 2028  /  AĞAÇLAR','insan':'BOĞAZ 2028  /  İNSAN PARÇALARI'}[group]
    label(title,0,8.0 if group in ('binalar','agaclar') else 6.4,.42)
    label('K1   •   LOW POLY   •   GLB / Y-UP   •   GÖSTERİM ÖLÇEKLERİ FARKLIDIR',0,-2,.21)
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(PREVIEW/(group+'.blend')))
    bpy.ops.render.render(write_still=True)

def finish(group):
    package(group)
    preview(group)
