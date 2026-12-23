"""The rebrand video's screen shattering behind the logo (separate RGBA pass, laid under glass_break.py's frames).
  python pane_break.py cracks                       -> assets/pane.js (crack polygons for the HTML page)
  python pane_break.py render --img last-frame.jpg [--frames 1155-1236 | --only a,b] [--scale 60] [--samples 16]
"""
import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glass_break as gb
from glass_break import *
W, H, RAD, T = 410., 728., 40., 11.
def rim():
    P = []
    for cx, cy, a0 in ((W - RAD, H - RAD, 0), (RAD - W, H - RAD, 90), (RAD - W, RAD - H, 180), (W - RAD, RAD - H, 270)):
        P += [(cx + RAD * math.cos(math.radians(a0 + i * 10)), cy + RAD * math.sin(math.radians(a0 + i * 10))) for i in range(10)]
    return P
gb.rng.seed(99); gb.RIM = lambda x, y: min(W - abs(x), H - abs(y)) - 1
CELLS = fracture(rim(), rmax=1000, N=13, w1=230, w2=130, grow_by=(1.4, 2.1))
def main():
    if sys.argv[1] == 'cracks':
        open(os.path.join(HERE, '..', 'assets', 'pane.js'), 'w').write('window.PANE=' + json.dumps([[[round(x), round(-y)] for x, y in (warp(*p, 0) for p in dense(P, 24))] for P, _ in CELLS], separators=(',', ':')) + '\n'); print(len(CELLS)); return
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.fps = FPS; gl = glass('glass', (.97, 1, .98), density=.35); pr, glow = printed(os.path.abspath(arg('--img', ''))); q = random.Random(4); S = []
    for P, ar in CELLS:
        cx, cy = sum(p[0] for p in P) / len(P), sum(p[1] for p in P) / len(P); Q = dense(P, 9); n = len(Q); V, F, m, uv = [], [], [], {}
        for z in (T / 2, 0, -T / 2): V += [((a - cx) / 100, (b - cy) / 100, z / 100) for a, b in (warp(x, y, z) for x, y in Q)]
        F = [list(range(n)), list(range(2 * n, 3 * n))[::-1]] + [[l * n + i, (l + 1) * n + i, (l + 1) * n + (i + 1) % n, l * n + (i + 1) % n] for l in (0, 1) for i in range(n)]; m = [0] * len(F); b = len(V)
        for x, y in Q: a, c = warp(x, y, -T / 2); V.append(((a - cx) / 100, (c - cy) / 100, -T / 200 - .004)); uv[len(V) - 1] = (a / (2 * W) + .5, c / (2 * H) + .5)
        F.append(list(range(b, b + n))); m.append(1); me = bpy.data.meshes.new('p'); me.from_pydata(V, [], F); me.materials.append(gl); me.materials.append(pr); me.polygons.foreach_set('material_index', m)
        ul = me.uv_layers.new(); [setattr(ul.data[i], 'uv', uv.get(l.vertex_index, (0, 0))) for i, l in enumerate(me.loops)]
        o = bpy.data.objects.new('p', me); o.rotation_mode = 'QUATERNION'; sc.collection.objects.link(o)
        d = max(math.hypot(cx, cy), 5); near = math.exp(-d / 260); sp = (3.5 + 11 * near) * q.uniform(.5, 1.4); ux, uy = cx / d, cy / d
        S.append((o, Vector((cx / 100, cy / 100, 0)), Vector((ux * sp + q.uniform(-1, 1), uy * sp + q.uniform(-.5, 1.5) + 1.5, q.uniform(-16, 5) - 8 * near)), Vector((-uy + q.uniform(-.6, .6), ux + q.uniform(-.6, .6), q.uniform(-.4, .4))).normalized(), q.uniform(1.2, 3.4) * (1 + 1.5 * clamp(1 - ar / 9000))))
    r = sc.render; c = sc.cycles; r.engine = 'CYCLES'; c.samples = int(arg('--samples', 16)); c.use_denoising = True; c.max_bounces = 7; c.transmission_bounces = 6; c.transparent_max_bounces = 10; c.caustics_refractive = c.caustics_reflective = False; c.sample_clamp_indirect = 5
    r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, int(arg('--scale', 60)); r.film_transparent = True; c.film_transparent_glass = True; r.use_motion_blur = True; r.motion_blur_shutter = .55; r.use_persistent_data = True; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; sc.view_settings.view_transform = 'Standard'
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (0, 0, D); cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = 2 * math.atan(9.6 / D); cam.data.dof.use_dof = True; cam.data.dof.focus_distance = D; cam.data.dof.aperture_fstop = .3
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    if 'Background' in w.node_tree.nodes: w.node_tree.nodes['Background'].inputs[0].default_value = (.018, .024, .014, 1)
    for loc, size, col, e in (((-9, 10, 10), (7, 3), (1, 1, 1), 1300), ((11, 3, 6), (1.2, 12), (1, 1, 1), 700), ((-12, -2, -3), (1.5, 12), (.85, 1, .95), 900), ((3, -11, 4), (10, 2), LIME, 900), ((0, 0, 1.5), (3, 3), LIME, 260)):
        l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.color = col; l.energy = e; o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; o.visible_glossy = o.visible_transmission = loc != (0, 0, 1.5); sc.collection.objects.link(o)
    F = [int(x) for x in arg('--only', '').split(',') if x]
    if not F: a, b = map(int, arg('--frames', '1155-1236').split('-')); F = range(a, b + 1)
    od = arg('--out', os.path.join(OUT, 'pane')); os.makedirs(od, exist_ok=True)
    for f in F:
        if os.path.exists(f'{od}/{f}.png') and '--force' not in sys.argv: continue
        for g in (f - 1, f, f + 1):
            k = tau(g / FPS - BREAK); e = (1 - math.exp(-.25 * k)) / .25
            for o, p, v, ax, om in S:
                o.location = p + v * e + Vector((0, -.5 * gb.G * k * k, 0)); o.rotation_quaternion = Quaternion(ax, om * k)
                o.keyframe_insert('location', frame=g); o.keyframe_insert('rotation_quaternion', frame=g)
        glow.inputs[1].default_value = .75 - .4 * sm(f / FPS - BREAK, 0, .4); sc.frame_set(f); r.filepath = f'{od}/{f}.png'; bpy.ops.render.render(write_still=True)
main()
