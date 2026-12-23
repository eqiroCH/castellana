"""Round the low-poly silhouette: triangles back to quads, sharp + open edges creased, Catmull-Clark on top."""
from cs import *

def smooth_mesh(o, levels=2, angle=32, quads=True):
    me = o.data
    bm = bmesh.new(); bm.from_mesh(me)
    if quads:
        bmesh.ops.join_triangles(bm, faces=[f for f in bm.faces if len(f.verts) == 3], cmp_seam=False, cmp_sharp=False, cmp_uvs=False, cmp_materials=False, angle_face_threshold=R(28), angle_shape_threshold=R(50))
    cr = bm.edges.layers.float.get("crease_edge") or bm.edges.layers.float.new("crease_edge")
    for e in bm.edges:
        sharp = len(e.link_faces) != 2 or e.calc_face_angle(0) > R(angle)
        e[cr] = 1.0 if sharp else 0.0
        e.smooth = not sharp
    bm.to_mesh(me); bm.free()
    m = o.modifiers.new("cc", "SUBSURF")
    m.levels = levels; m.render_levels = levels; m.subdivision_type = "CATMULL_CLARK"
    m.boundary_smooth = "ALL"; m.use_creases = True; m.uv_smooth = "NONE"
    for p in me.polygons: p.use_smooth = True
