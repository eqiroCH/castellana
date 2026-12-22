"""Car rig: steerable and rolling wheels, DRLs, beams, decal, showroom plate."""
from room import *
from smooth import smooth_mesh
from mathutils.bvhtree import BVHTree

K = 4.545 / 4.5
def T(x, y, z):  # three.js car coords (nose +x, up +y, right +z) -> Blender (nose -y, up +z)
    return Vector((-z * K, -x * K, y * K))


def split(o, key, n):
    """Split mesh object into n objects by face-centre bucket."""
    out = []
    for k in range(n):
        me = o.data.copy(); bm = bmesh.new(); bm.from_mesh(me)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if key(f.calc_center_median()) != k], context="FACES")
        bm.to_mesh(me); bm.free()
        q = bpy.data.objects.new(f"{o.name}_{k}", me); link(q)
        out.append(q)
    bpy.data.objects.remove(o)
    return out


SMOOTH = 2


def apply_mods(o):
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    o.modifiers.clear(); old = o.data; o.data = me


def empty(name, loc=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None); link(e); e.location = loc
    if parent: e.parent = parent
    return e


def rig_car(paint="silbergrau", rim=(0.16, 0.165, 0.175, 1)):
    c = load_car(paint)
    if SMOOTH:
        for k, a in dict(Paint=30, Black=34, BlackT=34, Tyre=50, Rim=34, WhiteButLessWhite=34, Windows=30, Glass2=40).items():
            smooth_mesh(c.objs[k], SMOOTH, a)
            if k in ("Tyre", "Rim", "Paint"):  # these get split / ray-cast later, so bake the result
                apply_mods(c.objs[k])
    c.mats["Rim"].node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = rim
    c.mats["Rim"].node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.34
    c.body = empty("BODY", parent=c.root)
    ob = c.objs
    # wheels
    bucket = lambda p: (1 if p.y > 0 else 0) + (2 if p.x > 0 else 0)
    parts = {k: split(ob.pop(k), bucket, 4) for k in ("Tyre", "Rim", "Rotor", "Caliper")}
    c.steer, c.spin = [], []
    for k in range(4):
        t = parts["Tyre"][k]
        co = [v.co for v in t.data.vertices]
        cen = Vector([(min(v[i] for v in co) + max(v[i] for v in co)) / 2 for i in range(3)])
        c.wheel_r = (max(v[1] for v in co) - min(v[1] for v in co)) / 2
        st = empty(f"steer{k}", cen, c.root); sp = empty(f"spin{k}", (0, 0, 0), st)
        for name in ("Tyre", "Rim", "Rotor", "Caliper"):
            p = parts[name][k]; p.data.transform(Matrix.Translation(-cen)); p.data.materials.clear(); p.data.materials.append(c.mats[name])
            p.parent = st if name == "Caliper" else sp
            for poly in p.data.polygons: poly.use_smooth = True
        c.steer.append(st); c.spin.append(sp)
    for o in ob.values(): o.parent = c.body
    c.wheel_y = (c.steer[0].location.y, c.steer[1].location.y)
    lights(c); decal(c); plate(c)
    return c


def lights(c):
    """Headlamp: dark bowl, light rings, 4-point DRL; tail lamps glow dark red."""
    o = c.objs.pop("Lights"); cy = 0
    def key(p):
        x, y, z = -p.y / K, p.z / K, -p.x / K
        if x <= cy: return 0
        if x < 1.56 or abs(z) > 0.805: return 1
        if x > 2.018 and 0.415 < y < 0.435: return 2
        if y > 0.54:
            r = math.hypot((y - 0.665) / 0.112, (abs(z) - 0.677) / 0.126)
            if 0.86 < r < 1.08: return 3
        return 4
    tail, marker, bar, ring, bowl = split(o, key, 5)
    c.m_drl = emission("drl", (0.92, 0.96, 1.0, 1), 38)
    c.m_bar = emission("drlbar", (0.92, 0.96, 1.0, 1), 9)
    mats = {tail: mat("tailin", **{"Base Color": (0.05, 0.002, 0.003, 1), "Roughness": .25, "Emission Color": (0.9, 0.02, 0.015, 1), "Emission Strength": 1.6}),
            marker: mat("marker", **{"Base Color": (0.02, 0.02, 0.022, 1), "Roughness": .3}), bar: c.m_bar,
            ring: mat("ring", **{"Base Color": (0.75, 0.77, 0.8, 1), "Metallic": 1.0, "Roughness": .14}),
            bowl: mat("bowl", **{"Base Color": (0.05, 0.052, 0.058, 1), "Metallic": .8, "Roughness": .28})}
    for ob, m in mats.items():
        ob.data.materials.clear(); ob.data.materials.append(m); ob.parent = c.body
    bar.data.materials.clear(); bar.data.materials.append(mats[bowl])
    for s in (1, -1):
        pts = [T(2.104 - 0.505 * (0.018 + 0.0185 * i), 0.4255, s * (0.473 + 0.0185 * i)) for i in range(11)]
        cu = bpy.data.curves.new("strip", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = 0.0045; cu.bevel_resolution = 3
        sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1)
        for q, pnt in zip(sp.points, pts): q.co = (*pnt, 1)
        so = bpy.data.objects.new("strip", cu); link(so, "head"); cu.materials.append(c.m_bar); so.parent = c.body
    # tail lens: ruby
    c.objs["Tex"].data.materials.clear(); c.objs["Tex"].data.materials.append(c.mats["Tex"])
    c.objs["Glass"].data.materials.clear(); c.objs["Glass"].data.materials.append(glass("ruby", (0.55, 0.01, 0.015, 1)))
    c.lamps = []
    for s in (1, -1):
        cx, cyy, cz = 1.666, 0.68, s * 0.685
        for dx, dy, dz in ((-.022, .027, -s * .036), (-.018, .024, s * .036), (.026, -.024, -s * .038), (.03, -.026, s * .034)):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.0085, location=T(cx + dx, cyy + dy, cz + dz))
            j = bpy.context.object; j.data.materials.append(c.m_drl); j.lightgroup = "head"; j.parent = c.body; j.scale = (1.3, 1.3, .8)
        ld = bpy.data.lights.new("beam", "SPOT"); ld.energy = 900; ld.color = (0.93, 0.965, 1.0); ld.spot_size = R(66); ld.spot_blend = 1.0; ld.shadow_soft_size = 0.03
        b = bpy.data.objects.new("beam", ld); link(b, "beam"); b.parent = c.body
        p = T(cx + 0.16, cyy - 0.0, cz); b.location = p
        aim = p + Vector((0, -6, -1.35)); b.rotation_euler = (aim - p).to_track_quat("-Z", "Y").to_euler()
        c.lamps.append(b)


def decal(c, body="CASTELLANA", x_mid=0.02, z_mid=0.300, cap=0.074, width=1.34, tone=None):
    """Side script, projected onto the painted flank like the factory film."""
    paint = c.objs["Paint"]
    bm = bmesh.new(); bm.from_mesh(paint.data); tree = BVHTree.FromBMesh(bm)
    c.m_decal = mat("decal", **{"Base Color": tone or (0.62, 0.63, 0.64, 1), "Roughness": 0.35, "Coat Weight": 0.6, "Coat Roughness": 0.05})
    red = mat("decal_red", **{"Base Color": srgb("#c4160f"), "Roughness": 0.35, "Coat Weight": 0.6, "Coat Roughness": 0.05})
    for s in (1, -1):
        for kind in ("text", "sq"):
            if kind == "text":
                t = text_mesh(body, FONT, cap, width, 0, "decaltext")
            else:
                me = bpy.data.meshes.new("sq"); me.from_pydata([(0, 0, 0), (cap, 0, 0), (cap, 0, cap), (0, 0, cap)], [], [(0, 1, 2, 3)]); t = bpy.data.objects.new("decalsq", me); link(t)
            b2 = bmesh.new(); b2.from_mesh(t.data)
            bmesh.ops.triangulate(b2, faces=b2.faces)
            for _ in range(4):
                long = [e for e in b2.edges if e.calc_length() > 0.022]
                if not long: break
                bmesh.ops.subdivide_edges(b2, edges=long, cuts=1); bmesh.ops.triangulate(b2, faces=b2.faces)
            gap = 0.055; total = width + cap + gap
            for v in b2.verts:
                u = v.co.x + (cap + gap if kind == "text" else 0) - total / 2
                # reads left to right on both flanks
                y = x_mid + (u if s > 0 else -u); z = z_mid - cap / 2 + v.co.z
                hit = tree.ray_cast(Vector((s * 1.6, y, z)), Vector((-s, 0, 0)))
                if hit[0] is None: v.co = Vector((s * 0.9, y, z)); v.tag = True
                else: v.co = hit[0] + Vector((s * 0.0018, 0, 0)); v.tag = False
            bmesh.ops.delete(b2, geom=[v for v in b2.verts if v.tag], context="VERTS")
            b2.to_mesh(t.data); b2.free()
            t.data.materials.append(c.m_decal if kind == "text" else red); t.parent = c.body
    bm.free()


def plate(c):
    """Dealer showroom plate instead of a licence plate: 300 x 80 mm, front."""
    m = mat("plate_f", **{"Base Color": (0.006, 0.006, 0.0065, 1), "Roughness": .35})
    w = mat("plate_t", **{"Base Color": (0.75, 0.75, 0.75, 1), "Roughness": .4}); r = mat("plate_r", **{"Base Color": srgb("#c4160f"), "Roughness": .4})
    e = empty("plate", T(2.215, 0.40, 0), c.body); e.rotation_euler = (R(-8), 0, 0)
    c.plate = e
    p = box("pl", -.15, .15, -.004, .004, -.04, .04, m, bevel=0.002); p.parent = e
    t = text_mesh("CASTELLANA.CH", FONT, 0.021, 0.205, 0.0, "plt"); t.location = (-.08, -.0055, -.0105); t.data.materials.append(w); t.parent = e
    q = quad("plq", [(-.125, -.0055, -.0125), (-.100, -.0055, -.0125), (-.100, -.0055, .0125), (-.125, -.0055, .0125)], r); q.parent = e


def set_paint(c, paint):
    hexs, metal, rough, flake = PAINTS[paint]
    b = c.paint.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = srgb(hexs); b.inputs["Metallic"].default_value = metal; b.inputs["Roughness"].default_value = rough
    for n in c.paint.node_tree.nodes:
        if n.type == "VECT_MATH" and n.operation == "SCALE": n.inputs["Scale"].default_value = flake
    dark = paint in ("weiss", "silbergrau")
    c.m_decal.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.012, 0.012, 0.013, 1) if dark else (0.66, 0.67, 0.68, 1)
