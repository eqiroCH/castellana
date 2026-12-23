"""Castellana digital showroom: car + materials + helpers (Blender 5.3 as module, Cycles CPU)."""
import bpy, bmesh, math, os, sys, time
from mathutils import Vector, Matrix, Euler

HERE = os.path.dirname(os.path.abspath(__file__))
R = math.radians


def srgb(hexs):
    h = hexs.lstrip("#")
    c = [int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (1.0,)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.render.use_persistent_data = True
    sc.view_settings.view_transform = "AgX"
    w = bpy.data.worlds.new("World")
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0, 0, 0, 1)
    return sc


# ---------------------------------------------------------------- materials
def mat(name, **kw):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    for k, v in kw.items():
        b.inputs[k].default_value = v
    return m


def paint_material(name, color, metallic, rough, flake=0.35, coat=1.0, spec_tint=None):
    """Two-layer car paint: metallic base with micro flakes in the normal, glassy clear coat on top."""
    m = mat(name, **{"Base Color": color, "Metallic": metallic, "Roughness": rough, "Coat Weight": coat, "Coat Roughness": 0.015, "Coat IOR": 1.52})
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    if flake > 0:
        tc = nt.nodes.new("ShaderNodeTexCoord")
        vor = nt.nodes.new("ShaderNodeTexVoronoi")
        vor.inputs["Scale"].default_value = 900.0
        nt.links.new(tc.outputs["Object"], vor.inputs["Vector"])
        # random normal tilt per cell: colour of the cell -> [-1,1] offset, mixed into the normal
        sub = nt.nodes.new("ShaderNodeVectorMath"); sub.operation = "SUBTRACT"
        sub.inputs[1].default_value = (0.5, 0.5, 0.5)
        nt.links.new(vor.outputs["Color"], sub.inputs[0])
        sc = nt.nodes.new("ShaderNodeVectorMath"); sc.operation = "SCALE"
        sc.inputs["Scale"].default_value = flake
        nt.links.new(sub.outputs[0], sc.inputs[0])
        geo = nt.nodes.new("ShaderNodeNewGeometry")
        add = nt.nodes.new("ShaderNodeVectorMath"); add.operation = "ADD"
        nt.links.new(geo.outputs["Normal"], add.inputs[0])
        nt.links.new(sc.outputs[0], add.inputs[1])
        nrm = nt.nodes.new("ShaderNodeVectorMath"); nrm.operation = "NORMALIZE"
        nt.links.new(add.outputs[0], nrm.inputs[0])
        nt.links.new(nrm.outputs[0], b.inputs["Normal"])
        # the clear coat keeps the smooth surface normal
        nt.links.new(geo.outputs["Normal"], b.inputs["Coat Normal"])
    return m


PAINTS = {
    #  id              hex        metallic rough flake
    "schwarz": ("#0b0c0e", 0.55, 0.30, 0.0),
    "castellana-rot": ("#b5120e", 0.35, 0.28, 0.0),
    "weiss": ("#e6e6e4", 0.0, 0.35, 0.0),
    "silbergrau": ("#8f9498", 0.88, 0.30, 0.0),
    "dunkelblau": ("#0f2656", 0.70, 0.29, 0.0),
    "gruen": ("#154227", 0.62, 0.28, 0.0),
}


def glass(name, tint, rough=0.0, ior=1.45, thin=True):
    """Architectural glass: straight-through transmission + sharp reflection (fast, no caustic noise)."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    mix = nt.nodes.new("ShaderNodeMixShader")
    fr = nt.nodes.new("ShaderNodeFresnel"); fr.inputs["IOR"].default_value = ior
    tr = nt.nodes.new("ShaderNodeBsdfTransparent"); tr.inputs["Color"].default_value = tint
    gl = nt.nodes.new("ShaderNodeBsdfAnisotropic"); gl.inputs["Roughness"].default_value = rough
    gl.inputs["Color"].default_value = (1, 1, 1, 1)
    nt.links.new(fr.outputs[0], mix.inputs[0])
    nt.links.new(tr.outputs[0], mix.inputs[1])
    nt.links.new(gl.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs[0])
    return m


def emission(name, color, strength):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    e = nt.nodes.new("ShaderNodeEmission")
    e.inputs[0].default_value = color
    e.inputs[1].default_value = strength
    nt.links.new(e.outputs[0], out.inputs[0])
    return m


# ---------------------------------------------------------------- car
class Car:
    pass


def load_car(paint="schwarz", smooth_angle=38, subdiv=0):
    """GT3 RS, 4.545 m long, nose towards -Y, centred on x/y, tyres on z=0."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(HERE, "porsche-911-gt3-rs.glb"))
    new = [o for o in bpy.data.objects if o not in before]
    objs = {}
    for o in [o for o in new if o.type == "MESH"]:
        me = o.data
        me.transform(o.matrix_world)
        o.parent = None
        o.matrix_world = Matrix.Identity(4)
        objs[me.materials[0].name.replace("1Mtl", "").replace("Mtl", "")] = o
    for o in [o for o in new if o.type == "EMPTY"]:
        bpy.data.objects.remove(o)
    mn = Vector((1e9,) * 3); mx = Vector((-1e9,) * 3)
    for o in objs.values():
        for v in o.data.vertices:
            for i in range(3):
                mn[i] = min(mn[i], v.co[i]); mx[i] = max(mx[i], v.co[i])
    s = 4.545 / (mx.y - mn.y)
    M = Matrix.Scale(s, 4) @ Matrix.Translation(Vector((-(mn.x + mx.x) / 2, -(mn.y + mx.y) / 2, -mn.z)))
    for o in objs.values():
        o.data.transform(M)
        bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0004)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(o.data); bm.free()
        o.data.update()
        if o.data.has_custom_normals:
            bpy.context.view_layer.objects.active = o
            o.select_set(True)
            bpy.ops.mesh.customdata_custom_splitnormals_clear()
            o.select_set(False)
        o.data.shade_smooth()
        o.data.set_sharp_from_angle(angle=R(smooth_angle))
    c = Car()
    c.objs = objs
    c.root = bpy.data.objects.new("CAR", None)
    bpy.context.scene.collection.objects.link(c.root)
    for o in objs.values():
        o.parent = c.root
    assign_car_materials(c, paint)
    return c


def assign_car_materials(c, paint):
    hexs, metal, rough, flake = PAINTS[paint]
    c.paint = paint_material("paint", srgb(hexs), metal, rough, flake)
    M = {
        "Paint": c.paint,
        "Black": mat("trim", **{"Base Color": (0.006, 0.0065, 0.007, 1), "Roughness": 0.38, "Coat Weight": 0.25, "Coat Roughness": 0.15}),
        "BlackT": mat("trimT", **{"Base Color": (0.006, 0.0065, 0.007, 1), "Roughness": 0.25, "Coat Weight": 0.5}),
        "Caliper": mat("caliper", **{"Base Color": srgb("#c8140f"), "Roughness": 0.3, "Coat Weight": 1.0, "Coat Roughness": 0.05}),
        "Rotor": mat("rotor", **{"Base Color": (0.10, 0.10, 0.105, 1), "Metallic": 0.9, "Roughness": 0.36}),
        "Rim": mat("rim", **{"Base Color": (0.045, 0.047, 0.052, 1), "Metallic": 0.9, "Roughness": 0.30, "Coat Weight": 0.6, "Coat Roughness": 0.08}),
        "Tyre": mat("tyre", **{"Base Color": (0.011, 0.011, 0.012, 1), "Roughness": 0.72, "Specular IOR Level": 0.35}),
        "WhiteButLessWhite": mat("cabin", **{"Base Color": (0.012, 0.012, 0.013, 1), "Roughness": 0.62}),
        "Tac": mat("tac", **{"Base Color": (0.01, 0.015, 0.02, 1), "Roughness": 0.3}),
        "Windows": glass("windows", (0.10, 0.11, 0.115, 1), ior=1.5),
        "Glass": glass("lens_small", (0.85, 0.86, 0.88, 1), ior=1.45),
        "Glass2": glass("lens_head", (0.93, 0.94, 0.95, 1), ior=1.45),
        "Lights": mat("lamp_inner", **{"Base Color": (0.55, 0.56, 0.58, 1), "Metallic": 1.0, "Roughness": 0.16}),
        "Tex": mat("tail", **{"Base Color": srgb("#7d0508"), "Roughness": 0.12, "Coat Weight": 1.0, "Coat Roughness": 0.02}),
        "Plate": mat("plate", **{"Base Color": (0.004, 0.004, 0.004, 1), "Roughness": 0.4}),
    }
    c.mats = M
    for k, o in c.objs.items():
        o.data.materials.clear()
        o.data.materials.append(M[k])


# ---------------------------------------------------------------- render helpers
def camera(loc, target, lens, w, h, shift=(0, 0), dof=None):
    sc = bpy.context.scene
    cd = bpy.data.cameras.new("cam")
    cam = bpy.data.objects.new("cam", cd)
    sc.collection.objects.link(cam)
    cam.location = loc
    d = Vector(target) - Vector(loc)
    cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    cd.lens = lens
    cd.sensor_width = 36
    cd.shift_x, cd.shift_y = shift
    if dof:
        cd.dof.use_dof = True
        cd.dof.focus_distance = dof[0]
        cd.dof.aperture_fstop = dof[1]
    sc.camera = cam
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.resolution_percentage = 100
    return cam


def area(name, loc, target, sx, sy, power, color=(1, 1, 1), visible_cam=False, spread=180, group=None):
    sc = bpy.context.scene
    ld = bpy.data.lights.new(name, "AREA")
    ld.shape = "RECTANGLE"; ld.size = sx; ld.size_y = sy
    ld.energy = power; ld.color = color; ld.spread = R(spread)
    o = bpy.data.objects.new(name, ld)
    sc.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    o.visible_camera = visible_cam
    if group:
        o.lightgroup = group
    return o


def render(path, spp=64, thresh=0.03, bounces=8, exposure=0.0, look="None", fmt="PNG", film_transparent=False):
    sc = bpy.context.scene
    cy = sc.cycles
    cy.samples = spp
    cy.use_adaptive_sampling = True
    cy.adaptive_threshold = thresh
    cy.use_denoising = True
    cy.denoiser = "OPENIMAGEDENOISE"
    cy.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    cy.denoising_prefilter = "ACCURATE"
    cy.max_bounces = bounces
    cy.diffuse_bounces = 4; cy.glossy_bounces = 6; cy.transmission_bounces = 8; cy.transparent_max_bounces = 12
    cy.sample_clamp_indirect = 6.0
    cy.caustics_reflective = False; cy.caustics_refractive = False
    cy.blur_glossy = 0.5
    sc.render.film_transparent = film_transparent
    sc.view_settings.exposure = exposure
    sc.view_settings.look = look
    sc.render.image_settings.file_format = fmt
    if fmt == "PNG":
        sc.render.image_settings.color_mode = "RGBA" if film_transparent else "RGB"
        sc.render.image_settings.color_depth = "8"
    sc.render.filepath = path
    t = time.time()
    bpy.ops.render.render(write_still=True)
    print(f"RENDER {os.path.basename(path)} {sc.render.resolution_x}x{sc.render.resolution_y} {time.time()-t:.1f}s", flush=True)
