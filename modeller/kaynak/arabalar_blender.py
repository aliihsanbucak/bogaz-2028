# Boğaz 2028 — araba gövdeleri (sedan, suv, sports, vip)
# Blender'da çalıştır: exec(open(r"...arabalar_blender.py", encoding="utf-8").read())
# Koordinat: oyun (x, y, z_ileri) = Blender (x, -y, z). glTF dışa aktarımı Y-yukarı yapar.
# Tekerlekler oyunda kodla kalır (dönme animasyonu); burada yalnız gövde var.
import bpy, bmesh, math
from mathutils import Vector

TYPES = {
    #           W     L     H     cabinH cabinL cabinZ wheelR wheelY wheelZ ride
    'sedan':  (2.05, 4.35, 0.72, 0.58, 2.00, -0.12, 0.40, 0.40, 1.28, 0.58),
    'suv':    (2.15, 4.55, 0.95, 0.78, 2.35, -0.05, 0.46, 0.46, 1.38, 0.72),
    'sports': (2.15, 4.40, 0.52, 0.42, 1.75, -0.22, 0.38, 0.36, 1.35, 0.42),
    'vip':    (2.20, 5.10, 0.78, 0.62, 2.55, -0.05, 0.42, 0.42, 1.55, 0.58),
}

MATS = {  # ad: (renk, metal, pürüz, ışıma)
    'Paint':     ((0.8, 0.1, 0.1, 1), 0.6, 0.3, 0),
    'Glass':     ((0.15, 0.3, 0.4, 1), 0.85, 0.12, 0),
    'Trim':      ((0.03, 0.04, 0.06, 1), 0.5, 0.5, 0),
    'Light':     ((1.0, 0.95, 0.8, 1), 0.3, 0.3, 1),
    'RearLight': ((0.9, 0.1, 0.1, 1), 0.2, 0.3, 1),
    'Chrome':    ((0.85, 0.87, 0.9, 1), 0.95, 0.15, 0),
}

def mat(name):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    col, metal, rough, emit = MATS[name]
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    bsdf.inputs['Base Color'].default_value = col
    bsdf.inputs['Metallic'].default_value = metal
    bsdf.inputs['Roughness'].default_value = rough
    if emit:
        bsdf.inputs['Emission Color'].default_value = col
        bsdf.inputs['Emission Strength'].default_value = 1.5
    return m

def g2b(x, y, z):  # oyun → Blender
    return Vector((x, -z, y))

def prism(name, profile, half_w, top_scale=1.0, top_y=None):
    """profile: [(z_ileri, y)] yan kesit (saat yönü fark etmez); X'te ±half_w uzatılır.
    top_scale: üst kenardaki noktaların genişlik oranı (tumblehome)."""
    bm = bmesh.new()
    ymax = max(p[1] for p in profile)
    left, right = [], []
    for z, y in profile:
        s = top_scale if (top_y is not None and y >= top_y - 1e-4) else 1.0
        left.append(bm.verts.new(g2b(-half_w * s, y, z)))
        right.append(bm.verts.new(g2b(half_w * s, y, z)))
    n = len(profile)
    bm.faces.new(left)
    bm.faces.new(list(reversed(right)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([left[i], left[j], right[j], right[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return ob

def box(name, size, center, material):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector((v.co.x * size[0], v.co.y * size[2], v.co.z * size[1]))  # oyun (w,h,l)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me)
    ob.location = g2b(*center)
    ob.data.materials.append(mat(material))
    bpy.context.collection.objects.link(ob)
    return ob

def apply_mods(ob):
    bpy.context.view_layer.objects.active = ob
    for m in list(ob.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)

def arch_cut(body, x_side, z, y, r, depth):
    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=r, depth=depth,
        location=g2b(x_side, y, z), rotation=(0, math.radians(90), 0))
    cyl = bpy.context.active_object
    mod = body.modifiers.new('arch', 'BOOLEAN')
    mod.operation = 'DIFFERENCE'; mod.object = cyl; mod.solver = 'EXACT'
    apply_mods(body)
    bpy.data.objects.remove(cyl, do_unlink=True)

def build(kind):
    W, L, H, cH, cL, cZ, wR, wY, wZ, ride = TYPES[kind]
    hw = W * 0.48
    bot = ride - H * 0.5 + (0.06 if kind != 'sports' else 0.04)
    top = ride + H * 0.5
    f, r = L * 0.5, -L * 0.5
    # --- alt gövde yan kesiti (ön = +z) ---
    if kind == 'sports':
        prof = [(r, bot), (f - 0.05, bot), (f, bot + 0.12), (f, top - 0.22),
                (f - 0.55, top - 0.08), (cZ + cL * 0.5, top), (r + 0.25, top), (r, top - 0.1)]
    elif kind == 'suv':
        prof = [(r, bot), (f, bot), (f, top - 0.18), (f - 0.25, top - 0.05),
                (f - 0.9, top), (r + 0.12, top), (r, top - 0.1)]
    else:
        prof = [(r, bot), (f, bot), (f, top - 0.2), (f - 0.35, top - 0.06),
                (cZ + cL * 0.5, top), (r + 0.2, top), (r, top - 0.12)]
    body = prism(f'{kind}_govde', prof, hw)
    # tekerlek kemerleri (yalnız dış kenarlar)
    for side in (-1, 1):
        for wz in (wZ, -wZ):
            arch_cut(body, side * (hw + 0.05), wz, wY, wR + 0.07, 0.75)
    body.data.materials.append(mat('Paint'))
    bev = body.modifiers.new('bev', 'BEVEL'); bev.width = 0.035; bev.segments = 2
    bev.limit_method = 'ANGLE'; bev.angle_limit = math.radians(35)
    apply_mods(body)

    # --- kabin (cam + tavan) ---
    roofY = top + cH * 0.9
    if kind == 'sports':
        cab = [(cZ + cL * 0.62, top), (cZ - cL * 0.75, top), (cZ - cL * 0.2, roofY), (cZ + cL * 0.1, roofY)]
    elif kind == 'suv':
        cab = [(cZ + cL * 0.55, top), (cZ - cL * 0.58, top), (cZ - cL * 0.56, roofY), (cZ + cL * 0.28, roofY)]
    else:
        cab = [(cZ + cL * 0.6, top), (cZ - cL * 0.62, top), (cZ - cL * 0.36, roofY), (cZ + cL * 0.26, roofY)]
    cabin = prism(f'{kind}_kabin', cab, W * 0.42, top_scale=0.86, top_y=roofY)
    cabin.data.materials.append(mat('Glass'))
    cabin.data.materials.append(mat('Paint'))
    for p in cabin.data.polygons:  # tavan boyalı, gerisi cam
        p.material_index = 1 if p.normal.z > 0.8 else 0
    bev = cabin.modifiers.new('bev', 'BEVEL'); bev.width = 0.03; bev.segments = 1
    bev.limit_method = 'ANGLE'; bev.angle_limit = math.radians(30)
    apply_mods(cabin)

    parts = [body, cabin]
    # tamponlar, ızgara, ışıklar, etekler, aynalar
    parts.append(box('tamponF', (W * 0.97, 0.2, 0.22), (0, bot + 0.1, f - 0.04), 'Trim'))
    parts.append(box('tamponR', (W * 0.97, 0.2, 0.22), (0, bot + 0.1, r + 0.04), 'Trim'))
    parts.append(box('izgara', (W * 0.42, 0.16 if kind == 'sports' else 0.24, 0.06),
                     (0, bot + 0.3 + (0.0 if kind == 'sports' else 0.08), f + 0.005),
                     'Chrome' if kind == 'vip' else 'Trim'))
    ly = top - (0.16 if kind == 'sports' else 0.24)
    for s in (-1, 1):
        parts.append(box('far', (0.42, 0.11, 0.06), (s * W * 0.33, ly, f - 0.005 if kind != 'sports' else f - 0.02), 'Light'))
        parts.append(box('stop', (0.44, 0.12, 0.06), (s * W * 0.32, top - 0.16, r + 0.005), 'RearLight'))
        parts.append(box('etek', (0.06, 0.12, L * 0.42), (s * (hw + 0.01), bot + 0.08, 0), 'Trim'))
        parts.append(box('ayna', (0.2, 0.1, 0.14), (s * (W * 0.47), top + 0.12, cZ + cL * 0.5), 'Paint'))
    if kind == 'sports':
        parts.append(box('kanat', (W * 0.9, 0.06, 0.4), (0, top + 0.3, r + 0.3), 'Trim'))
        for s in (-1, 1):
            parts.append(box('ayak', (0.07, 0.28, 0.12), (s * W * 0.3, top + 0.14, r + 0.32), 'Trim'))
    if kind == 'vip':
        for s in (-1, 1):
            parts.append(box('krom', (0.03, 0.05, L * 0.8), (s * (hw + 0.012), top - 0.06, 0), 'Chrome'))
    if kind == 'suv':
        for s in (-1, 1):
            parts.append(box('tavanray', (0.05, 0.06, cL * 0.7), (s * W * 0.3, roofY + 0.04, cZ - 0.05), 'Trim'))

    bpy.ops.object.select_all(action='DESELECT')
    for p in parts: p.select_set(True)
    bpy.context.view_layer.objects.active = body
    bpy.ops.object.join()
    ob = bpy.context.active_object
    ob.name = f'araba_{kind}'
    # boolean boş malzeme yuvası ekliyor: o yüzleri boyaya çevir, boş yuvaları at
    names = [s.material.name if s.material else None for s in ob.material_slots]
    paint_i = names.index('Paint')
    for p in ob.data.polygons:
        if names[p.material_index] is None:
            p.material_index = paint_i
    bpy.ops.object.material_slot_remove_unused()
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    try:
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(30))
    except Exception:
        bpy.ops.object.shade_flat()
    return ob

col = bpy.data.collections.get('Arabalar') or bpy.data.collections.new('Arabalar')
if col.name not in bpy.context.scene.collection.children:
    bpy.context.scene.collection.children.link(col)
for o in list(col.objects):
    bpy.data.objects.remove(o, do_unlink=True)
lc = bpy.context.view_layer.layer_collection.children[col.name]
bpy.context.view_layer.active_layer_collection = lc

RESULT = {}
for i, kind in enumerate(TYPES):
    ob = build(kind)
    ob.location.x = (i - 1.5) * 3.2  # önizleme için yan yana; dışa aktarımda sıfırlanır
    RESULT[kind] = len(ob.data.polygons)
print(RESULT)
