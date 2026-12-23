"""yard.py <wall|box|skin-a|skin-b|skin-c> <w> <h> <spp> <out.npz>  a stack of containers seen square-on, the red one is open and the car stands in it
wall   2400 x 1200 units, 192.15 units per metre, middle of the three main columns on x = 1200, ground line on y = 1080, for wide screens
box    the open container alone, for phones (2.50 m wide, 5:6)
skin-* one closed end, lit evenly, cut into nine slices by CSS (paint a, b, c; w = the white of the painted figures)"""
import sys
from rig import *
import mix as M
what, w, h, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
WC, HC, LC, GAP, VG = 2.438, 2.591, 6.058, .060, .015
PITCH = WC + GAP; PX = 192.15
GROUPS += ["flood", "box", "carkey", "lamp"]
sc = reset(); groups()

PAINT = {"a": "#262b2f", "b": "#3a4349", "c": "#525c62", "w": "#e2e5e5", "red": "#b3110c"}


def node(nt, kind, **kw):
    n = nt.nodes.new(kind)
    for k, v in kw.items():
        if k in n.inputs: n.inputs[k].default_value = v
        else: setattr(n, k, v)
    return n


def paint(name, hexs, number=None, seed=0.0):
    """container enamel: slightly faded, dust streaks running down, chipped edges, optional stencil"""
    m = mat(name, **{"Base Color": srgb(hexs), "Roughness": .48, "Specular IOR Level": .4}); nt = m.node_tree; b = nt.nodes["Principled BSDF"]; L = nt.links.new
    tc = node(nt, "ShaderNodeTexCoord"); off = node(nt, "ShaderNodeVectorMath", operation="ADD"); off.inputs[1].default_value = (seed * 3.1, seed * 1.7, seed * 5.3); L(tc.outputs["Object"], off.inputs[0])
    big = node(nt, "ShaderNodeTexNoise", Scale=1.3, Detail=5); L(off.outputs[0], big.inputs["Vector"])
    r1 = node(nt, "ShaderNodeMapRange"); r1.inputs[1].default_value = .3; r1.inputs[2].default_value = .7; r1.inputs[3].default_value = .84; r1.inputs[4].default_value = 1.12; L(big.outputs[0], r1.inputs[0])
    mp = node(nt, "ShaderNodeMapping"); mp.inputs["Scale"].default_value = (26, 26, .55); L(off.outputs[0], mp.inputs["Vector"])
    st = node(nt, "ShaderNodeTexNoise", Scale=1.0, Detail=6, Roughness=.6); L(mp.outputs[0], st.inputs["Vector"])
    r2 = node(nt, "ShaderNodeMapRange"); r2.inputs[1].default_value = .54; r2.inputs[2].default_value = .78; r2.inputs[3].default_value = 0; r2.inputs[4].default_value = .5; L(st.outputs[0], r2.inputs[0])
    c0 = node(nt, "ShaderNodeVectorMath", operation="SCALE"); c0.inputs[0].default_value = srgb(hexs)[:3]; L(r1.outputs[0], c0.inputs["Scale"])
    mx = node(nt, "ShaderNodeMix", data_type="RGBA"); L(r2.outputs[0], mx.inputs["Factor"]); L(c0.outputs[0], mx.inputs["A"]); base = srgb(hexs); mx.inputs["B"].default_value = (base[0] * .45 + .020, base[1] * .45 + .018, base[2] * .45 + .016, 1)
    col = mx.outputs["Result"]
    if number:
        im = node(nt, "ShaderNodeTexImage"); im.image = bpy.data.images.load(os.path.join(HERE, "yard", f"{number}.png")); im.image.colorspace_settings.name = "Non-Color"; im.extension = "CLIP"
        sep = node(nt, "ShaderNodeSeparateXYZ"); L(tc.outputs["Object"], sep.inputs[0]); com = node(nt, "ShaderNodeCombineXYZ")
        for ax, k, o in (("X", 1 / WC, .5), ("Z", 1 / HC, 0)):
            a = node(nt, "ShaderNodeMath", operation="MULTIPLY_ADD"); a.inputs[1].default_value = k; a.inputs[2].default_value = o; L(sep.outputs[ax], a.inputs[0]); L(a.outputs[0], com.inputs["X" if ax == "X" else "Y"])
        L(com.outputs[0], im.inputs["Vector"])
        ch = node(nt, "ShaderNodeTexNoise", Scale=34, Detail=8, Roughness=.68); L(off.outputs[0], ch.inputs["Vector"])
        r3 = node(nt, "ShaderNodeMapRange"); r3.inputs[1].default_value = .30; r3.inputs[2].default_value = .37; L(ch.outputs[0], r3.inputs[0])
        cov = node(nt, "ShaderNodeMath", operation="MULTIPLY"); L(im.outputs["Color"], cov.inputs[0]); L(r3.outputs[0], cov.inputs[1])
        fade = node(nt, "ShaderNodeMath", operation="MULTIPLY"); fade.inputs[1].default_value = .93; L(cov.outputs[0], fade.inputs[0])
        m2 = node(nt, "ShaderNodeMix", data_type="RGBA"); L(fade.outputs[0], m2.inputs["Factor"]); L(col, m2.inputs["A"]); m2.inputs["B"].default_value = (.72, .73, .73, 1); col = m2.outputs["Result"]
    # chips along the edges: bevelled normal against the true one
    bv = node(nt, "ShaderNodeBevel", samples=4); bv.inputs["Radius"].default_value = .010; geo = node(nt, "ShaderNodeNewGeometry"); dt = node(nt, "ShaderNodeVectorMath", operation="DOT_PRODUCT"); L(bv.outputs[0], dt.inputs[0]); L(geo.outputs["Normal"], dt.inputs[1])
    r4 = node(nt, "ShaderNodeMapRange"); r4.inputs[1].default_value = .995; r4.inputs[2].default_value = .90; L(dt.outputs["Value"], r4.inputs[0])
    cn = node(nt, "ShaderNodeTexNoise", Scale=16, Detail=7, Roughness=.7); L(off.outputs[0], cn.inputs["Vector"]); r5 = node(nt, "ShaderNodeMapRange"); r5.inputs[1].default_value = .56; r5.inputs[2].default_value = .62; L(cn.outputs[0], r5.inputs[0])
    ed = node(nt, "ShaderNodeMath", operation="MULTIPLY"); L(r4.outputs[0], ed.inputs[0]); L(r5.outputs[0], ed.inputs[1])
    m3 = node(nt, "ShaderNodeMix", data_type="RGBA"); L(ed.outputs[0], m3.inputs["Factor"]); L(col, m3.inputs["A"]); m3.inputs["B"].default_value = (.105, .062, .040, 1); L(m3.outputs["Result"], b.inputs["Base Color"])
    rr = node(nt, "ShaderNodeMapRange"); rr.inputs[1].default_value = .3; rr.inputs[2].default_value = .7; rr.inputs[3].default_value = .40; rr.inputs[4].default_value = .60; L(big.outputs[0], rr.inputs[0]); L(rr.outputs[0], b.inputs["Roughness"])
    dn = node(nt, "ShaderNodeTexNoise", Scale=2.6, Detail=2); L(off.outputs[0], dn.inputs["Vector"]); bp = node(nt, "ShaderNodeBump", Strength=.35, Distance=.02); L(dn.outputs[0], bp.inputs["Height"]); L(bp.outputs[0], b.inputs["Normal"])
    return m


def corrugated(name, x0, x1, z0, z1, y, depth, pitch, m, side=None):
    """trapezoid sheet. side=None: across the end wall (faces -y); side=±1: along a long wall at x0, running in +y from y to y + (x1 - x0)"""
    n = max(1, round((x1 - x0) / pitch)); p = (x1 - x0) / n; prof = []
    for i in range(n):
        for t, d in ((.0, 0), (.22, 0), (.295, 1), (.705, 1), (.78, 0)): prof.append((x0 + (i + t) * p, d * depth))
    prof.append((x1, 0)); v = []
    for u, d in prof:
        for z in (z0, z1): v.append((u, y + d, z) if side is None else (side[0] + side[1] * d, y + u - x0, z))
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(prof) - 1)]); o = bpy.data.objects.new(name, me); link(o); me.materials.append(m); return o


hole = mat("hole", **{"Base Color": (.004, .004, .004, 1), "Roughness": .9})
def frame(m, front=True):
    """corner posts, rails and castings of one end; local origin = bottom middle of the front face"""
    os_ = []; A = WC / 2
    for s in (-1, 1):
        os_.append(box("post", min(s * A, s * (A - .115)), max(s * A, s * (A - .115)), 0, .16, .118, HC - .118, m, .006))
        for z in (0, HC - .118):
            os_.append(box("cast", min(s * A, s * (A - .162)), max(s * A, s * (A - .162)), -.004, .178, z, z + .118, m, .008))
            cx, cz = s * (A - .081), z + .059; pts = []
            for k in range(24):
                a = 2 * math.pi * k / 24; pts.append((cx + .0255 * math.cos(a) , -.0052, cz + .0255 * math.sin(a) + (.014 if math.sin(a) > 0 else -.014)))
            os_.append(quad("hole", pts, hole))
    os_.append(box("top", -A + .115, A - .115, .002, .07, HC - .118 - .02, HC - .012, m, .006))
    os_.append(box("sill", -A + .115, A - .115, .002, .09, .012, .165, m, .006))
    return os_


def group(objs, loc, name="C"):
    e = bpy.data.objects.new(name, None); link(e); e.location = loc
    for o in objs: o.parent = e
    return e


def closed(col, x, z, number=None, seed=0.0):
    m = paint(f"p{col}{number}{seed}", PAINT[col], number, seed); A = WC / 2; o = frame(m)
    o.append(corrugated("sheet", -A + .113, A - .113, .16, HC - .135, .022, .0457, .2465, m))
    # long sides, only seen as dark gaps
    for s in (-1, 1): o.append(quad("side", [(s * (A - .02), .1, .05), (s * (A - .02), LC, .05), (s * (A - .02), LC, HC - .02), (s * (A - .02), .1, HC - .02)], m))
    o.append(quad("roof", [(-A, .05, HC - .02), (A, .05, HC - .02), (A, LC, HC - .02), (-A, LC, HC - .02)], m)); return group(o, (x, 0, z))


def opened(x, doors=(93, 98)):
    m = paint("pred", PAINT["red"], None, 9.0); A = WC / 2; o = frame(m); inner = paint("pin", "#a00f0b", None, 4.0)
    for s in (-1, 1): o.append(corrugated("wall", 0, LC - .2, .17, HC - .09, .14, .036, .278, inner, side=(s * (A - .070), s)))
    o.append(corrugated("back", -A + .02, A - .02, .17, HC - .09, LC - .1, .04, .2465, inner)); o.append(quad("ceil", [(-A, .05, HC - .10), (A, .05, HC - .10), (A, LC, HC - .10), (-A, LC, HC - .10)], inner))
    o.append(quad("roofx", [(-A, .05, HC - .02), (A, .05, HC - .02), (A, LC, HC - .02), (-A, LC, HC - .02)], m))
    for s in (-1, 1): o.append(quad("sidex", [(s * (A - .02), .1, .05), (s * (A - .02), LC, .05), (s * (A - .02), LC, HC - .02), (s * (A - .02), .1, HC - .02)], m))
    ply = mat("ply", **{"Base Color": (.085, .055, .034, 1), "Roughness": .55}); nt = ply.node_tree; tc = node(nt, "ShaderNodeTexCoord"); mp = node(nt, "ShaderNodeMapping"); mp.inputs["Scale"].default_value = (30, 1.2, 1); nz = node(nt, "ShaderNodeTexNoise", Scale=1.0, Detail=6); nt.links.new(tc.outputs["Object"], mp.inputs[0]); nt.links.new(mp.outputs[0], nz.inputs["Vector"]); rp = node(nt, "ShaderNodeMapRange"); rp.inputs[3].default_value = .55; rp.inputs[4].default_value = 1.4; nt.links.new(nz.outputs[0], rp.inputs[0]); sv = node(nt, "ShaderNodeVectorMath", operation="SCALE"); sv.inputs[0].default_value = (.085, .055, .034); nt.links.new(rp.outputs[0], sv.inputs["Scale"]); nt.links.new(sv.outputs[0], nt.nodes["Principled BSDF"].inputs["Base Color"])
    o.append(quad("floor_in", [(-A + .05, .02, .166), (A - .05, .02, .166), (A - .05, LC, .166), (-A + .05, LC, .166)], ply))
    # doors: frame and sheet with three swages, inner face towards the car, hinges on the posts
    dw, dh = 1.115, HC - .30; steel = mat("bar", **{"Base Color": (.32, .33, .34, 1), "Metallic": .8, "Roughness": .42}); rub = mat("rubber", **{"Base Color": (.012, .012, .012, 1), "Roughness": .7})
    for s, ang in ((-1, doors[0]), (1, doors[1])):
        parts = [box("dsheet", .05, dw - .05, .018, .026, .05, dh - .05, m)]
        for a in ((0, .06, 0, .055, 0, dh), (dw - .06, dw, 0, .055, 0, dh), (.06, dw - .06, 0, .055, 0, .08), (.06, dw - .06, 0, .055, dh - .08, dh)): parts.append(box("dfr", *a, m, .005))
        for k in range(3): zc = dh * (.25 + .25 * k); parts.append(box("swage", .09, dw - .09, .026, .050, zc - .06, zc + .06, m, .018))
        parts.append(box("seal", -.004, dw + .004, .050, .064, -.012, dh + .012, rub, .003)); parts.append(box("dsheet2", .045, dw - .045, .056, .070, .045, dh - .045, m))
        for bx in (.32, .82): parts.append(box("lock", bx - .017, bx + .017, -.060, -.026, -.05, dh + .05, steel, .010))
        e = group(parts, (s * (A - .055), .02, .165), "door"); e.scale = (-s, 1, 1); e.rotation_euler = (0, 0, R(ang) * (1 if s > 0 else -1)); o.append(e)
    return group(o, (x, 0, 0), "OPEN")


def asphalt():
    m = mat("asphalt", **{"Base Color": (.018, .019, .021, 1), "Roughness": .4, "Specular IOR Level": .5}); nt = m.node_tree; b = nt.nodes["Principled BSDF"]; L = nt.links.new; tc = node(nt, "ShaderNodeTexCoord")
    n1 = node(nt, "ShaderNodeTexNoise", Scale=.55, Detail=5, Roughness=.55); L(tc.outputs["Object"], n1.inputs["Vector"]); r = node(nt, "ShaderNodeMapRange"); r.inputs[1].default_value = .44; r.inputs[2].default_value = .56; r.inputs[3].default_value = .10; r.inputs[4].default_value = .42; L(n1.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs["Roughness"])
    n2 = node(nt, "ShaderNodeTexNoise", Scale=70, Detail=4); L(tc.outputs["Object"], n2.inputs["Vector"]); st = node(nt, "ShaderNodeMapRange"); st.inputs[1].default_value = .10; st.inputs[2].default_value = .42; st.inputs[3].default_value = .05; st.inputs[4].default_value = .5; L(r.outputs[0], st.inputs[0])
    bp = node(nt, "ShaderNodeBump", Distance=.006); L(n2.outputs[0], bp.inputs["Height"]); L(st.outputs[0], bp.inputs["Strength"]); L(bp.outputs[0], b.inputs["Normal"]); return m


def car_in(x):
    c = rig_car("silbergrau"); set_paint(c, "silbergrau"); c.root.location = (x, .10 + 4.545 / 2, .166)
    # two plates over the sill, ready to roll out
    al = mat("alu", **{"Base Color": (.16, .165, .17, 1), "Metallic": .85, "Roughness": .5})
    for s in (-1, 1):
        e = [box("ramp", -.17, .17, -.95, .10, -.012, .012, al, .004)] + [box("rib", -.165, .165, -.90 + k * .11, -.885 + k * .11, .012, .024, al, .003) for k in range(9)]
        g = group(e, (x + s * .79, 0, .165), "RAMP"); g.rotation_euler = (R(9.8), 0, 0)
    return c


def lights_open(x):
    for s in (-1, 1):
        q = quad("tube", [(x + s * .55 - .02, .5, HC - .115), (x + s * .55 + .02, .5, HC - .115), (x + s * .55 + .02, 5.4, HC - .115), (x + s * .55 - .02, 5.4, HC - .115)], emission("tube", (1, .95, .88, 1), 16), "box")
    a = area("inside", (x, 1.6, HC - .13), (x, 1.6, 0), 1.7, 2.6, 60, (1, .95, .88), spread=170, group="box"); a.visible_glossy = False
    k = area("carkey", (x - 1.6, -4.6, 3.3), (x, .2, .75), 2.6, .9, 150, (.96, .98, 1), spread=70, group="carkey"); return k


if what.startswith("skin"):
    closed(what[-1], 0, 0, None, {"a": 1.0, "b": 2.0, "c": 3.0, "w": 2.0}[what[-1]]); cam = camera((0, -20, HC / 2), (0, 0, HC / 2), 50, w, h); cam.data.type = "ORTHO"; cam.data.sensor_fit = "HORIZONTAL"; cam.data.ortho_scale = WC
    area("flood", (-5.5, -7, 6.5), (0, 0, 1.3), 3, 3, 1500, (.97, .985, 1), spread=120, group="flood")
else:
    X6 = PITCH; quad("ground", [(-40, -40, 0), (40, -40, 0), (40, 30, 0), (-40, 30, 0)], asphalt())
    layout = {(-1, 1): ("b", "1"), (0, 1): ("a", "2"), (1, 1): ("c", "3"), (-1, 0): ("c", "4"), (0, 0): ("b", "5")}
    rest = ["a", "c", "b", "b", "a", "c", "a", "b", "c", "a", "b"]; k = 0
    for j in range(3):
        for i in range(-3, 4):
            if (i, j) == (1, 0): continue
            col, num = layout.get((i, j), (rest[k % len(rest)], None)); k += (i, j) not in layout
            closed(col, i * PITCH, j * (HC + VG), num, seed=1 + i * 1.37 + j * 3.1)
    opened(X6); c = car_in(X6); key = lights_open(X6)
    if what == "wall":
        CX, D, CZ, UW, UH, GY = X6 - .55, 16.0, 1.70, 2400, 1200, 1080
        f = PX * D; cam = camera((CX, -D, CZ), (CX, 0, CZ), f / UW * 36, w, h); cam.data.shift_x = (-CX * PX) / UW; cam.data.shift_y = -(UH / 2 - (GY - CZ * PX)) / UW
    else:
        # exactly one container wide and up to its top edge, so it can stand under the closed ones as the foot of a tower
        BW, TOP, LOW = 2.50, HC + VG / 2, .42; cam = camera((X6 - .35, -15, 1.45), (X6 - .35, 0, 1.45), 15 / BW * 36, w, h); cam.data.sensor_fit = "HORIZONTAL"
        cam.data.shift_x = .35 / BW; cam.data.shift_y = (TOP - BW * h / w / 2 - 1.45) / BW
    # flood light from high on the left, like a yard mast; the lamps of the car have their own groups
    fl = area("flood", (-10.5, -11, 9.5), (.4, 0, 2.3), 2.4, 2.4, 5200, (.90, .95, 1), spread=110, group="flood")
    f2 = area("lamp", (1.0, -2.6, 7.6), (.6, .0, 1.2), 7.5, .5, 900, (1, .95, .88), spread=110, group="lamp")
    only = bpy.data.collections.new("closed_only")
    for o in sc.objects:
        if o.type == "MESH" and o.parent and (o.parent.name.split(".")[0] in ("C", "OPEN", "door")): only.objects.link(o)
    for x in only.collection_objects: x.light_linking.link_state = "EXCLUDE"
    key.light_linking.receiver_collection = only
    # headlights: light on the asphalt, none on the door leaves next to them
    leaves = bpy.data.collections.new("leaves")
    for o in sc.objects:
        if o.type == "MESH" and o.parent and o.parent.name.split(".")[0] in ("OPEN", "door"): leaves.objects.link(o)
    for x in leaves.collection_objects: x.light_linking.link_state = "EXCLUDE"
    for b in c.lamps: b.light_linking.receiver_collection = leaves
bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.62, .78, 1, 1); bg.inputs[1].default_value = .05; sc.world.lightgroup = "fill"
if os.environ.get("CROP"):      # x0,x1,y0,y1 in fractions from the lower left: a detail in full size
    r = sc.render; r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = map(float, os.environ["CROP"].split(","))
exr = os.path.abspath(out.replace(".npz", ".exr")); render_exr(exr, spp, thresh=.04, bounces=7); M.pack(exr)
