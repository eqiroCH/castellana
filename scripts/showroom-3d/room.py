"""Digital twin of the Castellana showroom (from the client's own photos).
Wall: white painted block masonry. Black steel columns. Dark slate tiles laid diagonally.
Halo-lit sign: white panel, red square, black extended oblique letters. Gallery on the left, folding doors on the right."""
from cs import *

WALL_Y = 3.6
FONT = os.path.join(HERE, "sign.ttf")
GROUPS = ["sign", "key", "rim", "flank", "nose", "edge", "wash", "washl", "spots", "gallery", "day", "head", "beam", "fill", "s1", "s2", "s3", "s4", "s5", "s6"]


def groups():
    vl = bpy.context.view_layer
    for g in GROUPS:
        if g not in [x.name for x in vl.lightgroups]:
            vl.lightgroups.add(name=g)


def link(o, group=None):
    if o.name not in bpy.context.scene.collection.objects:
        bpy.context.scene.collection.objects.link(o)
    if group:
        o.lightgroup = group
    return o


def box(name, x0, x1, y0, y1, z0, z1, m, bevel=0.0):
    me = bpy.data.meshes.new(name)
    v = [(x, y, z) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    f = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
    me.from_pydata(v, [], f)
    o = bpy.data.objects.new(name, me)
    link(o)
    me.materials.append(m)
    if bevel:
        b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 2
    return o


def quad(name, pts, m, group=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(pts, [], [tuple(range(len(pts)))])
    o = bpy.data.objects.new(name, me)
    link(o, group)
    me.materials.append(m)
    return o


def wall_material(course=0.25, length=0.50):
    m = mat("blockwork", **{"Base Color": (0.74, 0.745, 0.74, 1), "Roughness": 0.62, "Specular IOR Level": 0.35})
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Object"], sep.inputs[0])
    com = nt.nodes.new("ShaderNodeCombineXYZ")
    add = nt.nodes.new("ShaderNodeMath"); add.operation = "ADD"
    nt.links.new(sep.outputs["X"], add.inputs[0]); nt.links.new(sep.outputs["Y"], add.inputs[1])
    nt.links.new(add.outputs[0], com.inputs["X"]); nt.links.new(sep.outputs["Z"], com.inputs["Y"])
    br = nt.nodes.new("ShaderNodeTexBrick")
    br.offset = 0.5
    br.inputs["Scale"].default_value = 1.0
    br.inputs["Brick Width"].default_value = length
    br.inputs["Row Height"].default_value = course
    br.inputs["Mortar Size"].default_value = 0.0055
    br.inputs["Mortar Smooth"].default_value = 0.6
    br.inputs["Color1"].default_value = (0.735, 0.74, 0.735, 1)
    br.inputs["Color2"].default_value = (0.70, 0.706, 0.70, 1)
    br.inputs["Mortar"].default_value = (0.60, 0.605, 0.60, 1)
    nt.links.new(com.outputs[0], br.inputs["Vector"])
    nt.links.new(br.outputs["Color"], b.inputs["Base Color"])
    n1 = nt.nodes.new("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = 60; n1.inputs["Detail"].default_value = 6
    nt.links.new(tc.outputs["Object"], n1.inputs["Vector"])
    n2 = nt.nodes.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 5; n2.inputs["Detail"].default_value = 3
    nt.links.new(tc.outputs["Object"], n2.inputs["Vector"])
    # height = -mortar groove + paint texture + slight unevenness of the blocks
    h1 = nt.nodes.new("ShaderNodeMath"); h1.operation = "MULTIPLY"; h1.inputs[1].default_value = -0.0042
    nt.links.new(br.outputs["Fac"], h1.inputs[0])
    h2 = nt.nodes.new("ShaderNodeMath"); h2.operation = "MULTIPLY_ADD"; h2.inputs[1].default_value = 0.0011
    nt.links.new(n1.outputs[0], h2.inputs[0]); nt.links.new(h1.outputs[0], h2.inputs[2])
    h3 = nt.nodes.new("ShaderNodeMath"); h3.operation = "MULTIPLY_ADD"; h3.inputs[1].default_value = 0.006
    nt.links.new(n2.outputs[0], h3.inputs[0]); nt.links.new(h2.outputs[0], h3.inputs[2])
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.85; bp.inputs["Distance"].default_value = 1.0
    nt.links.new(h3.outputs[0], bp.inputs["Height"])
    nt.links.new(bp.outputs[0], b.inputs["Normal"])
    return m


def floor_material(tile=0.60, angle=45):
    m = mat("slate", **{"Specular IOR Level": 0.5})
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, R(angle)); mp.inputs["Location"].default_value = (0.17, 0.05, 0)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    br = nt.nodes.new("ShaderNodeTexBrick")
    br.offset = 0.0
    br.inputs["Scale"].default_value = 1.0
    br.inputs["Brick Width"].default_value = tile
    br.inputs["Row Height"].default_value = tile
    br.inputs["Mortar Size"].default_value = 0.0040
    br.inputs["Mortar Smooth"].default_value = 0.15
    br.inputs["Color1"].default_value = (0.030, 0.031, 0.0335, 1)
    br.inputs["Color2"].default_value = (0.040, 0.0405, 0.043, 1)
    br.inputs["Mortar"].default_value = (0.21, 0.21, 0.212, 1)
    nt.links.new(mp.outputs[0], br.inputs["Vector"])
    cloud = nt.nodes.new("ShaderNodeTexNoise"); cloud.inputs["Scale"].default_value = 4.2; cloud.inputs["Detail"].default_value = 9; cloud.inputs["Roughness"].default_value = 0.62
    nt.links.new(mp.outputs[0], cloud.inputs["Vector"])
    fine = nt.nodes.new("ShaderNodeTexNoise"); fine.inputs["Scale"].default_value = 22; fine.inputs["Detail"].default_value = 8; fine.inputs["Roughness"].default_value = 0.6
    nt.links.new(mp.outputs[0], fine.inputs["Vector"])
    rng = nt.nodes.new("ShaderNodeMapRange"); rng.inputs[1].default_value = 0.35; rng.inputs[2].default_value = 0.70; rng.inputs[3].default_value = 0.72; rng.inputs[4].default_value = 1.35
    nt.links.new(cloud.outputs[0], rng.inputs[0])
    mul = nt.nodes.new("ShaderNodeVectorMath"); mul.operation = "SCALE"
    nt.links.new(br.outputs["Color"], mul.inputs[0]); nt.links.new(rng.outputs[0], mul.inputs["Scale"])
    nt.links.new(mul.outputs[0], b.inputs["Base Color"])
    # honed slate look: gloss varies with the clouds, grout is matt
    rr = nt.nodes.new("ShaderNodeMapRange"); rr.inputs[1].default_value = 0.35; rr.inputs[2].default_value = 0.68; rr.inputs[3].default_value = 0.20; rr.inputs[4].default_value = 0.29
    nt.links.new(cloud.outputs[0], rr.inputs[0])
    ra = nt.nodes.new("ShaderNodeMath"); ra.operation = "MULTIPLY_ADD"; ra.inputs[1].default_value = 0.45
    nt.links.new(br.outputs["Fac"], ra.inputs[0]); nt.links.new(rr.outputs[0], ra.inputs[2])
    nt.links.new(ra.outputs[0], b.inputs["Roughness"])
    h1 = nt.nodes.new("ShaderNodeMath"); h1.operation = "MULTIPLY"; h1.inputs[1].default_value = -0.0014
    nt.links.new(br.outputs["Fac"], h1.inputs[0])
    h2 = nt.nodes.new("ShaderNodeMath"); h2.operation = "MULTIPLY_ADD"; h2.inputs[1].default_value = 0.0011
    nt.links.new(fine.outputs[0], h2.inputs[0]); nt.links.new(h1.outputs[0], h2.inputs[2])
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.35; bp.inputs["Distance"].default_value = 1.0
    nt.links.new(h2.outputs[0], bp.inputs["Height"]); nt.links.new(bp.outputs[0], b.inputs["Normal"])
    return m


def text_mesh(body, font, cap, width, depth, name="text"):
    """Text as mesh in the x/z plane, front towards -y; scaled to exact cap height and width. Origin = left baseline, back at y=0."""
    cu = bpy.data.curves.new(name, "FONT")
    cu.body = body; cu.font = bpy.data.fonts.load(font, check_existing=True)
    cu.size = 1.0; cu.resolution_u = 8
    o = bpy.data.objects.new(name, cu); link(o)
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    xs = [v.co.x for v in me.vertices]; 
    ref = bpy.data.curves.new(name + "_h", "FONT"); ref.body = "H"; ref.font = cu.font; ro = bpy.data.objects.new("h", ref); link(ro)
    bpy.context.view_layer.update()
    hm = bpy.data.meshes.new_from_object(ro.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    hh = max(v.co.y for v in hm.vertices)
    bpy.data.objects.remove(ro); bpy.data.objects.remove(o)
    x0, x1 = min(xs), max(xs)
    sx = width / (x1 - x0); sy = cap / hh
    for v in me.vertices:
        v.co = Vector(((v.co.x - x0) * sx, 0, v.co.y * sy))
    out = bpy.data.objects.new(name, me); link(out)
    if depth:
        s = out.modifiers.new("solid", "SOLIDIFY"); s.thickness = depth; s.offset = 0
    return out


def build_sign(cx, cz, wall_y=WALL_Y, w=3.62, h=0.60, halo=26.0):
    """Measured on the photo: panel 6:1, square and caps 10 % of the panel height apart, halo-lit."""
    white = mat("panel", **{"Base Color": (0.50, 0.51, 0.515, 1), "Roughness": 0.38, "Specular IOR Level": 0.45})
    black = mat("letters", **{"Base Color": (0.008, 0.008, 0.009, 1), "Roughness": 0.30, "Coat Weight": 0.3, "Coat Roughness": 0.1})
    # translucent acrylic block: glows by itself a little, like on the night photo of the real showroom
    red = mat("square", **{"Base Color": srgb("#b5120e"), "Roughness": 0.42, "Emission Color": srgb("#d9231e"), "Emission Strength": 0.62})
    led = emission("led", (0.93, 1.0, 0.95, 1), halo)
    t = 0.06
    y_front = wall_y - 0.03 - t
    box("panel", cx - w / 2, cx + w / 2, y_front, y_front + t, cz - h / 2, cz + h / 2, white, bevel=0.004)
    u = w / 1145.0
    x = lambda px: cx - w / 2 + px * u
    cap = 62 * u * 1.06; base = cz - cap / 2
    gap, depth = 0.042, 0.040
    yc = y_front - gap - depth / 2
    ls = text_mesh("CASTELLANA.CH", FONT, cap, 922 * u, depth, "letters")
    ls.location = (x(170), yc, base); ls.data.materials.append(black)
    q = 62 * u; s0, s1 = x(58), x(58) + q
    box("sq", s0, s1, yc - depth / 2, yc + depth / 2, cz - q / 2, cz + q / 2, red, bevel=0.002).lightgroup = "sign" 
    # LEDs sit behind the letters and shine back onto the panel: the light you see is only the reflected halo
    em = text_mesh("CASTELLANA.CH", FONT, cap, 922 * u, 0, "halo")
    em.location = (x(170), yc + depth / 2 + 0.004, base); em.data.materials.append(led); em.lightgroup = "sign"
    quad("sqhalo", [(s0 + .008, yc + depth / 2 + .004, cz - q / 2 + .008), (s1 - .008, yc + depth / 2 + .004, cz - q / 2 + .008), (s1 - .008, yc + depth / 2 + .004, cz + q / 2 - .008), (s0 + .008, yc + depth / 2 + .004, cz + q / 2 - .008)], led, "sign")
    for o in (em, bpy.data.objects["sqhalo"]):
        o.visible_camera = False


def column(x, y, top, m, s=0.20):
    """HEB 200 profile."""
    t, w = 0.015, 0.010
    box("colF1", x - s / 2, x + s / 2, y - s / 2, y - s / 2 + t, 0, top, m)
    box("colF2", x - s / 2, x + s / 2, y + s / 2 - t, y + s / 2, 0, top, m)
    box("colW", x - w / 2, x + w / 2, y - s / 2 + t, y + s / 2 - t, 0, top, m)


def twin_spot(x, y, z, target, power, group="spots", color=(1.0, 0.93, 0.84), size=62, blend=0.7):
    """The square double spots that hang in the real room: visible lens + a spot light."""
    black = bpy.data.materials.get("steel") or mat("steel", **{"Base Color": (0.012, 0.0125, 0.013, 1), "Roughness": 0.45})
    lens = bpy.data.materials.get("lens_" + group) or emission("lens_" + group, color + (1,), 55)
    for dx in (-0.09, 0.09):
        box("spotbox", x + dx - .075, x + dx + .075, y - .075, y + .075, z, z + .11, black)
        q = quad("lens", [(x + dx - .05, y - .05, z - .001), (x + dx - .05, y + .05, z - .001), (x + dx + .05, y + .05, z - .001), (x + dx + .05, y - .05, z - .001)], lens, group)
    ld = bpy.data.lights.new("spot", "SPOT")
    ld.energy = power; ld.color = color; ld.spot_size = R(size); ld.spot_blend = blend; ld.shadow_soft_size = 0.09
    o = bpy.data.objects.new("spot", ld); link(o, group)
    o.location = (x, y, z - 0.03)
    o.rotation_euler = (Vector(target) - o.location).to_track_quat("-Z", "Y").to_euler()
    return o


def build_room(sign_x=0.9, sign_z=3.02, col_l=-5.2, col_r=6.4, height=5.6, halo=26.0, sign_w=4.5):
    groups()
    steel = mat("steel", **{"Base Color": (0.012, 0.0125, 0.013, 1), "Roughness": 0.45})
    wallm, floorm = wall_material(), floor_material()
    plaster = mat("plaster", **{"Base Color": (0.72, 0.72, 0.71, 1), "Roughness": 0.8})
    quad("floor", [(-26, -26, 0), (26, -26, 0), (26, 26, 0), (-26, 26, 0)], floorm)
    # sign wall between the two columns, a second bay behind the left column (under the gallery)
    quad("wall", [(col_l - 0.05, WALL_Y, 0), (col_r, WALL_Y, 0), (col_r, WALL_Y, height), (col_l - 0.05, WALL_Y, height)], wallm)
    quad("wall_side", [(col_l, WALL_Y, 0), (col_l, WALL_Y + 5.5, 0), (col_l, WALL_Y + 5.5, height), (col_l, WALL_Y, height)], wallm)
    quad("wall_back", [(-26, WALL_Y + 5.5, 0), (col_l, WALL_Y + 5.5, 0), (col_l, WALL_Y + 5.5, height), (-26, WALL_Y + 5.5, height)], wallm)
    box("skirt", col_l, col_r, WALL_Y - 0.012, WALL_Y, 0, 0.07, steel)
    column(col_l - 0.02, WALL_Y - 0.10, height, steel, 0.24)
    column(col_r, WALL_Y - 0.10, height, steel, 0.24)
    # gallery slab with its edge towards the room
    box("slab", -26, col_l - 0.14, WALL_Y - 1.2, WALL_Y + 5.5, 2.72, 3.12, plaster)
    # ceiling
    quad("ceil", [(-26, -14, height), (-26, WALL_Y + 6, height), (26, WALL_Y + 6, height), (26, -14, height)], mat("ceiling", **{"Base Color": (0.30, 0.30, 0.30, 1), "Roughness": 0.9}))
    if sign_x is not None: build_sign(sign_x, sign_z, halo=halo, w=sign_w, h=sign_w / 6.03)


def setup_passes():
    sc = bpy.context.scene; vl = bpy.context.view_layer
    vl.cycles.denoising_store_passes = True
    sc.cycles.use_denoising = False


def render_exr(path, spp, thresh=0.02, bounces=7, seed=0):
    sc = bpy.context.scene; cy = sc.cycles
    cy.samples = spp; cy.use_adaptive_sampling = True; cy.adaptive_threshold = thresh; cy.adaptive_min_samples = 16
    cy.use_denoising = False
    cy.max_bounces = bounces; cy.diffuse_bounces = 4; cy.glossy_bounces = 5; cy.transmission_bounces = 6; cy.transparent_max_bounces = 10
    cy.sample_clamp_indirect = 4.0
    cy.caustics_reflective = False; cy.caustics_refractive = False; cy.blur_glossy = 0.8
    cy.use_light_tree = True; cy.seed = seed
    bpy.context.view_layer.cycles.denoising_store_passes = True
    st = sc.render.image_settings
    st.media_type = "MULTI_LAYER_IMAGE" if hasattr(st, "media_type") else st.media_type
    st.file_format = "OPEN_EXR_MULTILAYER"; st.color_depth = "16"; st.exr_codec = "ZIP"
    sc.render.filepath = path
    t = time.time(); bpy.ops.render.render(write_still=True)
    print(f"RENDER {os.path.basename(path)} {sc.render.resolution_x}x{sc.render.resolution_y} spp{spp} {time.time()-t:.1f}s", flush=True)


def exclude_room(*lights, floor=False, keep_wall=False):
    """Car lights shape the car and the floor only; wall, sign and ceiling keep their own light."""
    nm = "room_floor" if floor else "room_only"; col = bpy.data.collections.get(nm) or bpy.data.collections.new(nm)
    for o in bpy.context.scene.objects:
        if o.type == "MESH" and o.name.split(".")[0] in ("wall", "wall_side", "wall_back", "panel", "letters", "sq", "skirt", "colF1", "colF2", "colW", "slab", "ceil") + (("floor",) if floor else ()) and o.name not in col.objects:
            col.objects.link(o)
    for x in col.collection_objects: x.light_linking.link_state = "EXCLUDE"
    for l in lights: l.light_linking.receiver_collection = col
