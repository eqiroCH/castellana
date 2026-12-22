"""cloth.py <frames>  drop a fabric over the car and save the settled mesh"""
import sys
from rig import *
N = int(sys.argv[1]) if len(sys.argv) > 1 else 60
t0 = time.time()
sc = reset(); c = rig_car("gruen")
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
bm = bmesh.new()
for o in list(sc.objects):
    if o.type != "MESH" or o.name.startswith(("pl", "decal", "Sphere", "plt")): continue
    me = o.evaluated_get(dg).to_mesh(); me2 = me.copy(); me2.transform(o.matrix_world); bm.from_mesh(me2); bpy.data.meshes.remove(me2)
for o in list(sc.objects): bpy.data.objects.remove(o)
me = bpy.data.meshes.new("proxy"); bm.to_mesh(me); bm.free()
px = bpy.data.objects.new("proxy", me); link(px)
r = px.modifiers.new("r", "REMESH"); r.mode = "VOXEL"; r.voxel_size = 0.035
dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(px.evaluated_get(dg)); px.modifiers.clear(); px.data = me
print("proxy", len(me.polygons), f"{time.time()-t0:.1f}s", flush=True)
def collide(o, fr):
    m = o.modifiers.new("c", "COLLISION"); o.collision.thickness_outer = 0.012; o.collision.thickness_inner = 0.05; o.collision.cloth_friction = fr; o.collision.damping = .6
collide(px, 12)
fl = quad("fl", [(-6, -6, 0), (6, -6, 0), (6, 6, 0), (-6, 6, 0)], mat("x")); collide(fl, 30)
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=118, y_segments=176, size=1)
me = bpy.data.meshes.new("cloth")
# tailored outline: strongly rounded corners, otherwise they lie on the floor like dog ears
corner = [v for v in bm.verts if (abs(v.co.x) ** 3.2 + abs(v.co.y) ** 5.5) > 1.0]
bmesh.ops.delete(bm, geom=corner, context="VERTS")
for v in bm.verts: v.co = Vector((v.co.x * 1.90, v.co.y * 2.92 + 0.03, 1.42))
bm.to_mesh(me); bm.free()
cl = bpy.data.objects.new("cloth", me); link(cl)
m = cl.modifiers.new("cloth", "CLOTH"); s = m.settings
s.quality = 5; s.mass = .35; s.air_damping = 2.2
s.tension_stiffness = s.compression_stiffness = 14; s.shear_stiffness = 6; s.bending_stiffness = .9
s.tension_damping = s.compression_damping = 8; s.shear_damping = 5; s.bending_damping = .8
m.collision_settings.collision_quality = 3; m.collision_settings.distance_min = 0.012; m.collision_settings.use_self_collision = False
m.point_cache.frame_start, m.point_cache.frame_end = 1, N
sc.frame_start, sc.frame_end = 1, N
for f in range(1, N + 1):
    sc.frame_set(f)
    if f % 10 == 0: print("frame", f, f"{time.time()-t0:.1f}s", flush=True)
dg = bpy.context.evaluated_depsgraph_get()
res = bpy.data.meshes.new_from_object(cl.evaluated_get(dg))
import numpy as np
co = np.zeros(len(res.vertices) * 3, np.float32); res.vertices.foreach_get("co", co)
fa = np.array([tuple(p.vertices) for p in res.polygons], np.int32)
np.savez("cloth.npz", co=co.reshape(-1, 3), fa=fa)
print("CLOTH", co.reshape(-1, 3).min(0), co.reshape(-1, 3).max(0), f"{time.time()-t0:.1f}s", flush=True)
