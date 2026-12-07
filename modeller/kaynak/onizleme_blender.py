# Önizleme: geçici renk + tekerlek ('Onizleme' koleksiyonu, dışa aktarılmaz). arabalar_blender.py'den sonra çalıştır.
import bpy, math
from mathutils import Vector
TYPES = {'sedan':(2.05,4.35,0.72,0.58,2.00,-0.12,0.40,0.40,1.28,0.58),'suv':(2.15,4.55,0.95,0.78,2.35,-0.05,0.46,0.46,1.38,0.72),'sports':(2.15,4.40,0.52,0.42,1.75,-0.22,0.38,0.36,1.35,0.42),'vip':(2.20,5.10,0.78,0.62,2.55,-0.05,0.42,0.42,1.55,0.58)}
cols = {'sedan':(0.8,0.05,0.05,1),'suv':(0.02,0.4,0.35,1),'sports':(0.9,0.6,0.05,1),'vip':(0.02,0.02,0.03,1)}
pc = bpy.data.collections.get('Onizleme') or bpy.data.collections.new('Onizleme')
if pc.name not in bpy.context.scene.collection.children: bpy.context.scene.collection.children.link(pc)
for o in list(pc.objects): bpy.data.objects.remove(o, do_unlink=True)
tire = bpy.data.materials.get('onz_lastik') or bpy.data.materials.new('onz_lastik'); tire.use_nodes = True
next(n for n in tire.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'].default_value = (0.02,0.02,0.02,1)
for kind,(W,L,H,cH,cL,cZ,wR,wY,wZ,ride) in TYPES.items():
    ob = bpy.data.objects['araba_'+kind]
    pm = bpy.data.materials.get('onz_'+kind) or bpy.data.materials.new('onz_'+kind); pm.use_nodes = True
    b = next(n for n in pm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = cols[kind]; b.inputs['Metallic'].default_value = 0.6; b.inputs['Roughness'].default_value = 0.3
    for i, s in enumerate(ob.material_slots):
        if ob.data.materials[i] and ob.data.materials[i].name == 'Paint':
            s.link = 'OBJECT'; s.material = pm
    for sx in (-1, 1):
        for wz in (wZ, -wZ):
            bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=wR, depth=0.28, location=ob.location+Vector((sx*W*0.52, -wz, wY)), rotation=(0, math.radians(90), 0))
            t = bpy.context.active_object; t.data.materials.append(tire)
            for c in t.users_collection: c.objects.unlink(t)
            pc.objects.link(t)
print('onizleme ok')
