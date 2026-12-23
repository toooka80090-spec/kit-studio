"""Blender (Cycles) glass break for the 2027 reel: old logo -> new V. Needs the `bpy` wheel (pip install bpy).
  python glass_break.py sim                      bake the rigid-body fracture -> out/sim.npz
  python glass_break.py render [--frames a-b] [--step n] [--only 1100,1160] [--scale 75] [--samples 40] [--out dir]
Frame numbers are reel frames (30 fps); the result is RGBA, laid over the HTML page. 1 unit = 100 px on the V's plane.
"""
import bpy, math, os, random, sys
import numpy as np
from mathutils import Matrix, Quaternion, Vector
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'out'); os.makedirs(OUT, exist_ok=True)
FPS, CR, BREAK = 30, [35.6, 36.6, 37.6], 38.5
R, TH, D, G, IMP = 230.0, 15.0, 19.0, 36.0, (34.0, 26.0)
SIMFPS, SIMN = 300, 460
arg = lambda k, d: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
rng = random.Random(2027); rr = rng.uniform
clamp = lambda x, a=0., b=1.: max(a, min(b, x))
def sm(t, a, b): x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x)

# --- clock: the hit at full speed -> bullet time -> full speed again
def rate(s): return 1 if s < .08 else 1 - .945 * sm(s, .08, .2) if s < .2 else .055 + .945 * sm(s, 1.15, 1.8)
_c = np.concatenate([[0], np.cumsum([rate(i / 1000) / 1000 for i in range(5000)])])
def tau(s): return float(np.interp(max(0, s) * 1000, np.arange(5001), _c))

# --- plate-glass fracture: radials from the impact, independent chords in every sector (px, y up)
def clip(P, a, b):
    nx, ny = b[1] - a[1], a[0] - b[0]; c = a[0] * nx + a[1] * ny; O = []
    for k, v in enumerate(P):
        w = P[(k + 1) % len(P)]; fv, fw = v[0] * nx + v[1] * ny - c, w[0] * nx + w[1] * ny - c
        if fv <= 0: O.append(v)
        if fv * fw < 0: u = fv / (fv - fw); O.append((v[0] + (w[0] - v[0]) * u, v[1] + (w[1] - v[1]) * u))
    return O
def fracture(rim=None, rmax=330, N=12, w1=105, w2=55, grow_by=(1.5, 2.7)):
    cells = []; pt = lambda r, a: (IMP[0] + r * math.cos(a), IMP[1] + r * math.sin(a))
    def grow(r0, l, a0, a1):
        if r0 > rmax: return
        w = (a1 - a0) * r0; r1 = max(r0 + 12, r0 * rr(*grow_by)); n = (r1 * rr(.88, 1.12), r1 * rr(.88, 1.12))
        if w > w1 or (w > w2 and rng.random() < .35):
            m = a0 + (a1 - a0) * rr(.32, .68); k = l[0] * l[1] * math.sin(a1 - a0) / (l[0] * math.sin(m - a0) + l[1] * math.sin(a1 - m))
            grow(r0, (l[0], k), a0, m); grow(r0, (k, l[1]), m, a1); return
        cells.append([pt(l[0], a0), pt(n[0], a0), pt(n[1], a1), pt(l[1], a1)]); grow(r1, n, a0, a1)
    A = [(i + rr(-.36, .36)) / N * math.tau for i in range(N)]; A.append(A[0] + math.tau)
    for a, b in zip(A, A[1:]):
        r = rr(13, 22); n = (r * rr(.8, 1.2), r * rr(.8, 1.2)); cells.append([pt(0, 0), pt(n[0], a), pt(n[1], b)]); grow(r, n, a, b)
    res = []
    for q in cells:
        P = list(rim) if rim else [(R * math.cos(k / 200 * math.tau), R * math.sin(k / 200 * math.tau)) for k in range(200)]
        for k in range(len(q)):
            P = clip(P, q[k], q[(k + 1) % len(q)])
            if not P: break
        if len(P) < 3: continue
        area = sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P))) / 2
        if area > 14: res.append((P, area))
    return res
# one continuous warp field for every cut: edges turn rough but neighbours still fit; it drifts with depth like real fracture faces
WV = [(rr(0, 6.28), rr(.02, .055) * (1 + k * .55), rr(0, 6.28), rr(-.12, .12), 1.9 / (1 + k * .7)) for k in range(7)]
RIM = lambda x, y: R - 1 - math.hypot(x, y)
def warp(x, y, z):
    f = clamp(RIM(x, y) / 14); dx = dy = 0
    for a, w, ph, zz, am in WV:
        s = am * math.sin((x * math.cos(a) + y * math.sin(a)) * w + ph + z * zz); dx -= s * math.sin(a); dy += s * math.cos(a)
    return x + dx * f, y + dy * f
def dense(P, step=5.):
    O = []
    for k, v in enumerate(P):
        w = P[(k + 1) % len(P)]; n = max(1, int(math.dist(v, w) / step))
        O += [(v[0] + (w[0] - v[0]) * i / n, v[1] + (w[1] - v[1]) * i / n) for i in range(n)]
    return O

# --- materials
def nodes(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); return m, t, o
def glass(name, col, rough=0., density=0., glow=0.):
    m, t, o = nodes(name); g = t.nodes.new('ShaderNodeBsdfGlass'); g.inputs['Color'].default_value = (*col, 1); g.inputs['Roughness'].default_value = rough; g.inputs['IOR'].default_value = 1.5
    tr = t.nodes.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value = (*[c ** .5 for c in col], 1); lp = t.nodes.new('ShaderNodeLightPath'); mx = t.nodes.new('ShaderNodeMixShader')
    t.links.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); t.links.new(g.outputs[0], mx.inputs[1]); t.links.new(tr.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], o.inputs['Surface'])
    if glow: # a little self-light so tiny splinters read against black
        e = t.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (.93, 1, .86, 1); e.inputs[1].default_value = glow; ad = t.nodes.new('ShaderNodeAddShader'); t.links.new(mx.outputs[0], ad.inputs[0]); t.links.new(e.outputs[0], ad.inputs[1]); t.links.new(ad.outputs[0], o.inputs['Surface'])
    if density:
        v = t.nodes.new('ShaderNodeVolumeAbsorption'); v.inputs['Color'].default_value = (.30, .86, .50, 1); v.inputs['Density'].default_value = density; t.links.new(v.outputs[0], o.inputs['Volume'])
    return m
def printed(img=os.path.join(HERE, '..', 'assets', 'old-logo.png')):
    m, t, o = nodes('print'); im = t.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(img); im.extension = 'EXTEND'
    d = t.nodes.new('ShaderNodeBsdfDiffuse'); e = t.nodes.new('ShaderNodeEmission'); a = t.nodes.new('ShaderNodeAddShader'); e.name = 'glow'
    t.links.new(im.outputs[0], d.inputs[0]); t.links.new(im.outputs[0], e.inputs[0]); t.links.new(d.outputs[0], a.inputs[0]); t.links.new(e.outputs[0], a.inputs[1]); t.links.new(a.outputs[0], o.inputs[0]); return m, e
def emit(name, col, k):
    m, t, o = nodes(name); e = t.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = k; t.links.new(e.outputs[0], o.inputs[0]); return m, e
lin = lambda h: tuple(((c / 255 + .055) / 1.055) ** 2.4 if c > 10 else c / 3294.6 for c in bytes.fromhex(h))
LIME = lin('9AD00C')

def build():
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.fps = FPS
    gl = glass('glass', (.97, 1, .98), density=.35); pr, prglow = printed(); objs = []
    for P, area in fracture():
        cx, cy = sum(p[0] for p in P) / len(P), sum(p[1] for p in P) / len(P); Q = dense(P); n = len(Q); V, F, mats, uv = [], [], [], {}
        layers = [(TH / 2, .9), (TH / 2 - .9, 0), (TH / 6, 0), (-TH / 6, 0), (-TH / 2 + .9, 0), (-TH / 2, .9)]
        size = math.sqrt(area) / 2
        for z, ins in layers:
            for x, y in Q: a, b = warp(x, y, z); k = 1 - ins / max(size, 4); V.append(((a - cx) * k / 100, (b - cy) * k / 100, z / 100))
        L = len(layers); F.append(list(range(n))); F.append(list(range((L - 1) * n, L * n))[::-1]); mats += [0, 0]
        for l in range(L - 1):
            for i in range(n): j = (i + 1) % n; F.append([l * n + i, (l + 1) * n + i, (l + 1) * n + j, l * n + j]); mats.append(0)
        b = len(V)  # the print: paint on the back of the glass
        for x, y in Q: p, q = warp(x, y, -TH / 2); V.append(((p - cx) * .998 / 100, (q - cy) * .998 / 100, -TH / 200 - .004)); uv[len(V) - 1] = (p / (2 * R) + .5, q / (2 * R) + .5)
        F.append(list(range(b, b + n))); mats.append(1)
        me = bpy.data.meshes.new('shard'); me.from_pydata(V, [], F); me.materials.append(gl); me.materials.append(pr); me.polygons.foreach_set('material_index', mats)
        ul = me.uv_layers.new(); [setattr(ul.data[i], 'uv', uv.get(l.vertex_index, (0, 0))) for i, l in enumerate(me.loops)]
        ob = bpy.data.objects.new('shard', me); ob.location = (cx / 100, cy / 100, 0); sc.collection.objects.link(ob); objs.append((ob, dict(c=(cx, cy), area=area, d=math.dist((cx, cy), IMP), size=size)))
    return sc, objs, prglow

def launch(objs):
    r = random.Random(11); L = []
    for ob, h in objs:
        d = max(h['d'], 4); ux, uy = (h['c'][0] - IMP[0]) / d, (h['c'][1] - IMP[1]) / d; near = math.exp(-d / 90); light = clamp(1 - h['area'] / 6000, .1); hero = r.random() < .1 and h['area'] > 700
        sp = (5.2 + 15 * near) * r.uniform(.45, 1.4); v = Vector((ux * sp + r.uniform(-1, 1), uy * sp + r.uniform(-1, 1) + 2.4, r.uniform(26, 44) if hero else r.uniform(-9, 14) + 9 * near * r.random()))
        ax = Vector((-uy + r.uniform(-.7, .7), ux + r.uniform(-.7, .7), r.uniform(-.5, .5))).normalized(); L.append((v, ax, (2.5 + 9 * light) * r.uniform(.5, 1.4)))
    return L

def sim():
    sc, objs, _ = build(); sc.render.fps = SIMFPS; sc.gravity = (0, -G, 0); sc.frame_start, sc.frame_end = 1, SIMN
    bpy.ops.rigidbody.world_add(); w = sc.rigidbody_world; w.collection = bpy.data.collections.new('rb'); w.substeps_per_frame = 4; w.solver_iterations = 20; w.point_cache.frame_end = SIMN
    for (ob, h), (v, ax, om) in zip(objs, launch(objs)):
        w.collection.objects.link(ob); b = ob.rigid_body; b.mass = max(h['area'] / 1500, .02); b.collision_shape = 'CONVEX_HULL'; b.use_margin = True; b.collision_margin = .0; b.restitution = .25; b.friction = .3; b.linear_damping = .12; b.angular_damping = .06; b.use_deactivation = False
        ob.rotation_mode = 'QUATERNION'; p0 = ob.location.copy(); b.kinematic = True; b.keyframe_insert('kinematic', frame=1)
        for f in (1, 2, 3, 4): dt = (f - 1) / SIMFPS; ob.location = p0 + v * dt; ob.rotation_quaternion = Quaternion(ax, om * dt); ob.keyframe_insert('location', frame=f); ob.keyframe_insert('rotation_quaternion', frame=f)
        b.kinematic = False; b.keyframe_insert('kinematic', frame=4)
    P = np.zeros((SIMN, len(objs), 7))
    for f in range(1, SIMN + 1):
        sc.frame_set(f); dg = bpy.context.evaluated_depsgraph_get()
        for i, (ob, _) in enumerate(objs): m = ob.evaluated_get(dg).matrix_world; q = m.to_quaternion(); P[f - 1, i] = (*m.translation, *q)
    np.savez_compressed(os.path.join(OUT, 'sim.npz'), P=P); e = P[80, :, :3]; print('sim', P.shape, 'spread@.27s', e.std(0), 'end', P[-1, :, :3].mean(0))

def symbol():
    k = 520 / 673; X = lambda x: (x - 966) * k / 100; Y = lambda y: (930 - y) * k / 100
    def quad(a, c, b, n=14): return [((1 - u) ** 2 * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]) for u in [i / n for i in range(n + 1)]]
    v = [(764, 738), *quad((851, 738), (875, 740), (885, 760)), (966, 942), *quad((1048, 760), (1058, 740), (1081, 738)), (1169, 738), (966, 1193)]
    wl = [(630, 738), *quad((695, 738), (716, 739), (725, 758)), (818, 965), *quad((757, 965), (732, 963), (721, 942))]
    cu = bpy.data.curves.new('V', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = .2; cu.bevel_depth = .012; cu.bevel_resolution = 2; cu.offset = -.012
    for P in (v, wl, [(1932 - x, y) for x, y in wl]):
        s = cu.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = True
        for p, (x, y) in zip(s.points, P): p.co = (X(x), Y(y), 0, 1)
    o = bpy.data.objects.new('V', cu); m, t, out = nodes('lime'); b = t.nodes.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*LIME, 1); b.inputs['Roughness'].default_value = .3; b.inputs['Coat Weight'].default_value = .6
    # front face shows the exact brand lime, the sides take light
    e = t.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (*LIME, 1); gm = t.nodes.new('ShaderNodeTexCoord'); sx = t.nodes.new('ShaderNodeSeparateXYZ'); gt = t.nodes.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = .98; mx = t.nodes.new('ShaderNodeMixShader')
    t.links.new(gm.outputs['Normal'], sx.inputs[0]); t.links.new(sx.outputs[2], gt.inputs[0]); t.links.new(gt.outputs[0], mx.inputs[0]); t.links.new(b.outputs[0], mx.inputs[1]); t.links.new(e.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], out.inputs[0]); cu.materials.append(m)
    bpy.context.scene.collection.objects.link(o); return o

def render():
    F = [int(x) for x in arg('--only', '').split(',') if x]
    if not F: a, b = map(int, arg('--frames', '1056-1244').split('-')); F = list(range(a, b + 1, int(arg('--step', 1))))
    odir = arg('--out', os.path.join(OUT, 'glass')); os.makedirs(odir, exist_ok=True); F = [f for f in F if '--force' in sys.argv or not os.path.exists(f'{odir}/{f}.png')]
    if not F: return
    sc, objs, prglow = build(); P = np.load(os.path.join(OUT, 'sim.npz'))['P']; r = sc.render; c = sc.cycles
    r.engine = 'CYCLES'; c.samples = int(arg('--samples', 40)); c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.use_denoising = True; c.max_bounces = 10; c.transmission_bounces = 9; c.transparent_max_bounces = 12; c.diffuse_bounces = 2; c.glossy_bounces = 4; c.caustics_refractive = c.caustics_reflective = False; c.sample_clamp_indirect = 6
    r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, int(arg('--scale', 75)); r.film_transparent = True; c.film_transparent_glass = True; r.use_motion_blur = True; r.motion_blur_shutter = .55; r.use_persistent_data = True
    if '--threads' in sys.argv: r.threads_mode = 'FIXED'; r.threads = int(arg('--threads', 4))
    r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; sc.view_settings.view_transform = 'Standard'
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (0, 0, D); cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = 2 * math.atan(9.6 / D); cam.data.dof.use_dof = True; cam.data.dof.focus_distance = D; cam.data.dof.aperture_fstop = .22
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.018, .024, .014, 1) if 'Background' in w.node_tree.nodes else None
    def area(loc, size, col, e, name='a'):
        l = bpy.data.lights.new(name, 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.color = col; l.energy = e; o = bpy.data.objects.new(name, l); o.location = loc; o.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; sc.collection.objects.link(o); return o
    area((-9, 10, 10), (7, 3), (1, 1, 1), 1500); area((11, 3, 6), (1.2, 12), (1, 1, 1), 700); area((-12, -2, -3), (1.5, 12), (.85, 1, .95), 900); area((3, -11, 4), (10, 2), LIME, 900); area((0, 9, -9), (12, 3), (1, 1, 1), 1000)
    inner = area((0, 0, -3), (4, 4), LIME, 0, 'inner'); inner.rotation_euler = (math.pi, 0, 0)
    lm, le = emit('leak', lin('B9F020'), 0); me = bpy.data.meshes.new('leak'); me.from_pydata([(2.27 * math.cos(i / 96 * math.tau), 2.27 * math.sin(i / 96 * math.tau), -.42) for i in range(96)], [], [list(range(96))]); me.materials.append(lm); leak = bpy.data.objects.new('leak', me); sc.collection.objects.link(leak)
    V = symbol(); rig = bpy.data.objects.new('rig', None); sc.collection.objects.link(rig)
    for o, _ in objs: o.parent = rig; o.rotation_mode = 'QUATERNION'
    leak.parent = rig
    # splinters and glass dust
    q = random.Random(5); sg = glass('splinter', (.95, 1, .97), glow=.32); bits = []; shapes = []
    for k in range(9):
        a, b = q.uniform(.5, 1), q.uniform(.15, .5); n = q.choice([3, 3, 4]); A = sorted(q.uniform(0, 6.28) for _ in range(n)); z = q.uniform(.06, .16); pts = [(a * math.cos(x), b * math.sin(x)) for x in A]
        m = bpy.data.meshes.new('sp'); m.from_pydata([(x, y, z) for x, y in pts] + [(x * 1.15, y * 1.1, -z) for x, y in pts], [], [list(range(n)), list(range(n, 2 * n))[::-1]] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)]); m.materials.append(sg); shapes.append(m)
    for k in range(1100):
        a, dd = q.uniform(0, 6.283), math.sqrt(q.random()) * R * q.choice([.35, .8, 1]); x, y = IMP[0] + dd * math.cos(a), IMP[1] + dd * math.sin(a); l = math.hypot(x, y)
        if l > R: x, y = x * R / l, y * R / l
        dust = k > 420; sp = q.uniform(2, 34) if dust else q.uniform(3, 30); o = bpy.data.objects.new('bit', shapes[k % 9]); s = q.uniform(.01, .03) if dust else .04 + .2 * q.random() ** 3; o.scale = (s, s, s); o.rotation_mode = 'QUATERNION'; o.parent = rig; sc.collection.objects.link(o)
        bits.append((o, Vector((x / 100, y / 100, 0)), Vector((math.cos(a) * sp, math.sin(a) * sp + 2, q.uniform(-9, 16))), Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1))).normalized(), q.uniform(5, 40), q.uniform(2.5, 5) if dust else q.uniform(.8, 2.4), q.uniform(0, 6)))
    r2 = random.Random(3); J = [dict(gap=.2 + .9 * r2.random() ** 1.7, tx=r2.uniform(-1, 1), ty=r2.uniform(-1, 1), tz=r2.uniform(-1, 1)) for _ in objs]
    rel = []
    def key(f):
        t = f / FPS; s = t - BREAK; k = tau(s); broke = s >= 0; x = min(k * SIMFPS, SIMN - 1.001); i0 = int(x); u = x - i0; late = sm(t, CR[2] + .1, BREAK)
        for i, ((ob, h), j) in enumerate(zip(objs, J)):
            st = 0 if h['d'] < 62 else 1 if h['d'] < 135 else 2; c0 = CR[st] + (h['d'] % 70) / 70 * .1; a = 1 - math.exp(-(t - c0) * 28) if t > c0 else 0; w = a * (.8 + 1.5 * late)
            A, B = P[i0, i], P[i0 + 1, i]; q0, q1 = Quaternion(A[3:]), Quaternion(B[3:]); rot = q0.slerp(q1, u) @ (Quaternion((1, 0, 0), w * j['tx'] * .035) @ Quaternion((0, 1, 0), w * j['ty'] * .035))
            ob.location = Vector(A[:3] * (1 - u) + B[:3] * u) + Vector((0, 0, w * j['tz'] * .025 + .12 * late * math.exp(-h['d'] / 110))); ob.rotation_quaternion = rot; ob.scale = [1 - w * j['gap'] * .9 / max(h['size'], 5)] * 3
            for p in ('location', 'rotation_quaternion', 'scale'): ob.keyframe_insert(p, frame=f)
        for o, p, v, ax, om, dr, ph in bits:
            e = (1 - math.exp(-dr * k)) / dr; o.location = p + v * e + Vector((0, -.42 * G * k * k, 0)); o.rotation_quaternion = Quaternion(ax, ph + om * k); o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_quaternion', frame=f)
        sh = Vector((0, 0, 0))
        if not broke:
            for cc in CR:
                g = 1 - clamp((t - cc) / .35)
                if t >= cc and g > 0: sh = Vector((math.sin(t * 151) * .15 * g, math.cos(t * 127) * .15 * g, 0))
            g = clamp((t - 34.2) / (BREAK - 34.2)); sh += Vector((math.sin(t * 97) * .05 * g, math.cos(t * 113) * .05 * g, 0))
        rig.location = sh; rig.scale = [1.08 if broke else 1 + .08 * clamp((t - 34.2) / (BREAK - 34.2)) ** 3] * 3
        ob_ = sm(s, .05, .95) * (1 - sm(s, 1.2, 2.2)); rig.rotation_euler = (-.06 * ob_, .22 * ob_, 0)
        a = 1 - (1 - clamp(s / 1.5)) ** 4; V.scale = [.34 + .66 * a] * 3; V.location = (0, 0, -.2 - 3.2 * (1 - a)); V.rotation_euler = (.24 * (1 - sm(s, 0, 1.7)), -.8 * (1 - sm(s, 0, 1.7)), 0)
        for o in (rig, V): [o.keyframe_insert(p, frame=f) for p in ('location', 'scale', 'rotation_euler')]
    done = set()
    for f in F:
        for g in (f - 1, f, f + 1):
            if g not in done: key(g); done.add(g)
        t = f / FPS; s = t - BREAK; broke = s >= 0; crack = .3 * sm(t, CR[0], CR[0] + .12) + .25 * sm(t, CR[1], CR[1] + .12) + .45 * sm(t, CR[2], BREAK)
        prglow.inputs[1].default_value = .78 if not broke else .78 - .6 * sm(s, 0, .35)
        le.inputs[1].default_value = 3.2 * crack; leak.hide_render = broke or crack < .01; V.hide_render = not broke
        inner.data.energy = 60 * crack if not broke else 420 * math.exp(-s * 1.6) + 160
        for o, *_ in bits: o.hide_render = not broke
        r.use_border = not broke; r.use_crop_to_border = False; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = .2, .8, .34, .66  # only the disc before the hit
        sc.frame_set(f); r.filepath = f'{odir}/{f}.png'; bpy.ops.render.render(write_still=True)
if __name__ == '__main__': sim() if sys.argv[1] == 'sim' else render()
