# Created by Tejas — https://github.com/Tejas-pr/claude-editing-style (Apache-2.0; keep this notice, see NOTICE)
"""style-12 · Green: a green-screen take becomes one connected scene (templates/green/scene.html).

    python3 green.py init   DIR                              copy scene.html + a starter scene.js into DIR
    python3 green.py key    RAW DIR [--start 1.5 --end 20 --speed 1.15] [--sim .07 --blend .09] [--face x,y,w,h]
                                                             cut.mov, person/ (keyed), skin/ (what goes in front), anchor.js, keys.jpg
    python3 green.py wall   DIR clip1.mp4 clip2.mov cover1.png …   your own clips / pictures for the green (wall/, wall.js)
    python3 green.py stills DIR sheet.png 0,1.5,3,…          check sheet
    python3 green.py layers DIR                              bg.mp4 + mid.mov (alpha + voice) + front.mov (alpha) for the Edits app
    python3 green.py final  DIR OUT.mp4 [--music m.mp3 --vol .12] [--sfx DIR]   local render, no Edits needed
    python3 green.py cues   DIR                              every moment that needs a sound
    python3 green.py demo   DIR                              a synthetic green-screen clip run through every step

Needs ffmpeg, node 22+, Google Chrome. Face tracking uses Apple Vision (macOS + Xcode command line tools); anywhere else pass
--face x,y,w,h (the face box on a 1080x1920 frame) and it stays fixed. No Python packages."""
import argparse, json, math, os, shutil, statistics as st, subprocess as sp, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); TPL = os.path.join(HERE, "..", "templates", "green")
FF = ["ffmpeg", "-y", "-v", "error"]
IMG, VID = (".png", ".jpg", ".jpeg", ".webp"), (".mp4", ".mov", ".m4v", ".webm", ".mkv")

def run(cmd, **k):
    r = sp.run(cmd, capture_output=True, **k)
    if r.returncode: sys.exit(f"failed: {' '.join(map(str, cmd))[:300]}\n{r.stderr.decode()[-1500:]}")
    return r.stdout
def probe(f, what, stream="v:0"):
    return run(["ffprobe", "-v", "error", "-select_streams", stream, "-show_entries", what, "-of", "csv=p=0", f]).decode().strip().strip(",")
def frames(d): return len([f for f in os.listdir(d) if f.endswith((".png", ".jpg"))])
def fresh(d): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)

def init(a):
    os.makedirs(a.dir, exist_ok=True)
    for f in ("scene.html", "scene.js"):
        if f == "scene.html" or not os.path.exists(os.path.join(a.dir, f)): shutil.copy(os.path.join(TPL, f), a.dir)
    print(f"{a.dir}: scene.html + scene.js (edit scene.js)")

def patch(cut, t, x, y, w, h, n=16):
    """n*n RGB pixels of a box given in 1080x1920 units"""
    x, y = max(0, min(1080 - w, x)), max(0, min(1920 - h, y))
    d = run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", cut, "-frames:v", "1", "-vf",
             f"scale=1080:1920,crop={int(w)}:{int(h)}:{int(x)}:{int(y)},scale={n}:{n}:flags=area,format=rgb24", "-f", "rawvideo", "-"])
    return [tuple(d[i:i + 3]) for i in range(0, len(d), 3)]

def learn(shirt, skin, path, N=17):
    """a colour table (.cube) that is white on this take's shirt and black on its skin: for every colour, which of the two has
    more samples near it (kernel density in Y/U/V, brightness counts less than hue). Returns the share of mixed-up samples."""
    yuv = lambda c: (.45 * (.299 * c[0] + .587 * c[1] + .114 * c[2]), 1.6 * (-.169 * c[0] - .331 * c[1] + .5 * c[2]), 1.6 * (.5 * c[0] - .419 * c[1] - .081 * c[2]))
    thin = lambda P, n=420: [yuv(c) for c in P[::max(1, len(P) // n)]]
    A, B = thin(shirt), thin(skin); near = lambda p, P: math.log(sum(math.exp(-((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2) / 60) for q in P) / len(P) + 1e-300)
    far = lambda p, P: -min((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2 for q in P) / 60
    def score(p):
        a, b = near(p, A), near(p, B)
        return (a - b) if max(a, b) > -40 else far(p, A) - far(p, B)          # unseen colour: the closer side
    err = (sum(score(p) < 0 for p in A) / len(A) + sum(score(p) > 0 for p in B) / len(B)) / 2; k = 255 / (N - 1)
    with open(path, "w") as f:
        f.write(f"LUT_3D_SIZE {N}\n")
        for b in range(N):
            for g in range(N):
                for r in range(N): v = 1 / (1 + math.exp(-max(-30, min(30, score(yuv((r * k, g * k, b * k))) * 1.2)))); f.write(f"{v:.4f} {v:.4f} {v:.4f}\n")
    return err

def key(a):
    init(a); D = a.dir; cut = os.path.join(D, "cut.mov"); s = a.speed
    W0, H0 = [int(v) for v in probe(a.raw, "stream=width,height").split(",")[:2]]
    W, H = (1440, 2560) if min(W0, H0) >= 1440 else (1080, 1920)
    trim = (["-ss", str(a.start)] if a.start else []) + (["-to", str(a.end)] if a.end else [])
    fit = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
    audio = probe(a.raw, "stream=codec_name", "a:0")
    src = [*trim, "-i", a.raw] + ([] if audio else ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"])
    run([*FF, *src, "-filter_complex", f"[0:v]setpts=(PTS-STARTPTS)/{s},fps=30,{fit},format=yuv444p[v];[{0 if audio else 1}:a]asetpts=PTS-STARTPTS,atempo={s},aresample=48000[a]",
         "-map", "[v]", "-map", "[a]", "-shortest", "-c:v", "libx264", "-preset", "veryfast", "-crf", "6", "-c:a", "pcm_s16le", cut])
    n = int(probe(cut, "stream=nb_frames")); dur = n / 30
    # green = median of the two top corners
    if a.green: g = [int(a.green.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4)]
    else:
        px = [c for t in (dur * .2, dur * .5, dur * .8) for x in (10, 1010) for c in patch(cut, t, x, 40, 60, 60)]
        g = [int(st.median(c[k] for c in px)) for k in range(3)]
    if g[1] < max(g[0], g[2]) + 25: print(f"WARNING: the top corners are rgb{tuple(g)}, not clearly green: pass --green RRGGBB")
    print(f"{n} frames, {dur:.2f} s, {W}x{H}, green #{g[0]:02x}{g[1]:02x}{g[2]:02x}")
    person, skin = os.path.join(D, "person"), os.path.join(D, "skin"); fresh(person); fresh(skin)
    k = f"chromakey=0x{g[0]:02x}{g[1]:02x}{g[2]:02x}:{a.sim}:{a.blend},lutyuv=a='clip((val-36)*1.25,0,255)',format=rgba,despill=type=green:mix=0.5:expand=0.1"
    cpus = max(2, min(6, (os.cpu_count() or 4) // 2)); step = math.ceil(n / cpus); chunks = [(i, min(step, n - i)) for i in range(0, n, step)]
    def kj(c): run([*FF, "-ss", f"{c[0] / 30:.4f}", "-i", cut, "-vf", k, "-frames:v", str(c[1]), "-start_number", str(c[0] + 1), "-compression_level", "1", person + "/%04d.png"])
    pool = ThreadPoolExecutor(cpus); keyed = [pool.submit(kj, c) for c in chunks]      # keys while the tracker runs
    # face boxes
    boxes = None
    if a.face: boxes = [[float(v) for v in a.face.split(",")]] * n
    elif shutil.which("swiftc"):
        with tempfile.TemporaryDirectory() as td:
            run(["swiftc", "-O", os.path.join(HERE, "green_track.swift"), "-o", td + "/track"]); run([td + "/track", cut, td + "/t.json"]); raw = json.load(open(td + "/t.json"))
        seen = [b for b in raw if b]; print(f"face found in {len(seen)}/{len(raw)} frames")
        if seen:
            boxes, last = [], seen[0]
            for b in raw: last = b or last; boxes.append(last)
            boxes = (boxes + [last] * n)[:n]
    if not boxes: sys.exit("no face track: pass --face x,y,w,h (the face box on a 1080x1920 frame)")
    # what is skin, what is shirt: learned from the face and the chest of this take
    sh, sk = [], []
    def look(i):
        f = int((i + .5) * n / 8); x, y, w, h = boxes[f]; t = f / 30        # face · chest + both shoulders
        return patch(cut, t, x + w * .12, y + h * .3, w * .76, h * .3), [c for px, py, pw, ph in ((.1, 1.6, .8, .35), (-.35, 1.34, .35, .4), (1., 1.34, .35, .4)) for c in patch(cut, t, x + w * px, y + h * py, w * pw, h * ph)]
    with ThreadPoolExecutor(cpus) as p:
        for u, v in p.map(look, range(8)): sk += u; sh += v
    far = lambda c: sum((c[k] - g[k]) ** 2 for k in range(3)) > 70 ** 2           # drop pixels of the green screen
    sh, sk = [c for c in sh if far(c)], [c for c in sk if far(c)]
    if len(sh) < 50 or len(sk) < 50: sys.exit("no face / shirt pixels where the face box says: check --face x,y,w,h")
    err = learn(sh, sk, os.path.join(D, "skin.cube"))
    if err > .15: print(f"WARNING: shirt and skin colours are close ({err:.0%} mixed up): check the yellow in keys.jpg; a sticker / outfit may cover the hands")
    for j in keyed: j.result()
    fc = ("[0:v]scale=540:960,format=rgb24,lut3d=skin.cube,format=gray,negate[n];"
          "[1:v]alphaextract,scale=540:960[p];[p][n]blend=all_mode=multiply,median=radius=9,boxblur=2:1,lut=y='clip((val-70)*2.2,0,255)',scale=1080:1920,split[m][q];"
          "[q]lut=y=255,format=rgb24[w];[w][m]alphamerge")
    def sj(c): run([*FF, "-ss", f"{c[0] / 30:.4f}", "-i", "cut.mov", "-framerate", "30", "-start_number", str(c[0] + 1), "-i", "person/%04d.png", "-filter_complex", fc,
                    "-frames:v", str(c[1]), "-start_number", str(c[0] + 1), "-compression_level", "1", "skin/%04d.png"], cwd=D)
    with ThreadPoolExecutor(cpus) as p: list(p.map(sj, chunks))
    anchors(D, boxes, n, bool(a.face))
    pick = [max(1, int((i + .5) * n / 5)) for i in range(5)]; inp, f = [], []
    for j, i in enumerate(pick):
        inp += ["-i", f"{person}/{i:04d}.png", "-i", f"{skin}/{i:04d}.png"]
        f.append(f"color=0x3050c0:s=360x640,format=rgb24[c{j}];[{2 * j}]scale=360:640[p{j}];[c{j}][p{j}]overlay=shortest=1:format=auto[a{j}];[{2 * j + 1}]scale=360:640,format=rgba,colorchannelmixer=bb=0:aa=.6[s{j}];[a{j}][s{j}]overlay=shortest=1:format=auto[o{j}]")
    run([*FF, *inp, "-filter_complex", ";".join(f) + ";" + "".join(f"[o{j}]" for j in range(5)) + "hstack=5", "-frames:v", "1", os.path.join(D, "keys.jpg")])
    print(f"person/ skin/ anchor.js done. LOOK at {D}/keys.jpg: no green edge, no holes; yellow = face + hands only (it stays in front of stickers and outfits)")

def anchors(D, boxes, n, fixed):
    """per frame [collar x, collar y, scale, chin y]: the collar is where the skin ends below the chin"""
    sm = lambda a, r: [sum(a[max(0, i - r):i + r + 1]) / len(a[max(0, i - r):i + r + 1]) for i in range(len(a))]
    md = lambda a, r: [st.median(a[max(0, i - r):i + r + 1]) for i in range(len(a))]
    cx = sm(md([b[0] + b[2] / 2 for b in boxes], 2), 2); cy = sm(md([b[1] + b[3] for b in boxes], 2), 2); fw = sm([b[2] for b in boxes], 12); W, H = 270, 480
    def one(i):
        r = run(["ffmpeg", "-v", "error", "-threads", "1", "-i", f"{D}/skin/{i:04d}.png", "-vf", "alphaextract,scale=270:480", "-pix_fmt", "gray", "-f", "rawvideo", "-"])
        x0, y0, best = int(cx[i - 1] / 4), int(cy[i - 1] / 4), 0
        for x in range(max(0, x0 - 14), min(W, x0 + 20)):
            y = min(H - 1, y0 + 6)
            while y < H - 1 and r[y * W + x] > 110: y += 1
            best = max(best, y)
        y = max(0, best - 10); xs = [x for x in range(max(0, x0 - 45), min(W, x0 + 45)) if r[y * W + x] > 110]
        return best * 4 - cy[i - 1], (sum(xs) / len(xs) * 4 - cx[i - 1] if xs else None)
    with ThreadPoolExecutor(8) as p: o = list(p.map(one, range(1, n + 1)))
    def clean(v, lo, hi, default):
        ok = [x for x in v if x is not None and lo < x < hi]; last = st.median(ok) if ok else default; out = []
        for x in v:
            if x is not None and lo < x < hi: last = x
            out.append(last)
        return sm(md(out, 5), 3)
    k = st.median(fw) / 500; oy = clean([v for v, _ in o], 120 * k, 330 * k, 225 * k); ox = clean([v for _, v in o], -110 * k, 110 * k, 0)
    A = [[round(cx[i] + ox[i], 1), round(cy[i] + oy[i], 1), round(fw[i] / 500, 3), round(cy[i], 1)] for i in range(n)]
    open(os.path.join(D, "anchor.js"), "w").write("window.ANCHOR=" + json.dumps(A))

def wall(a):
    W = os.path.join(a.dir, "wall"); fresh(W); vids, pics = [], []
    fit = "scale=467:830:force_original_aspect_ratio=increase,crop=467:830"
    def one(j):
        i, f = j; e = os.path.splitext(f)[1].lower()
        if e in IMG: run([*FF, "-i", f, "-vf", fit, "-frames:v", "1", "-q:v", "2", f"{W}/p{i:02d}.jpg"]); pics.append((i, {"src": f"wall/p{i:02d}.jpg"}))
        elif e in VID:
            d = f"{W}/{i:02d}"; os.makedirs(d); L = float(probe(f, "format=duration") or 0); t = max(0, min(a.at, L - a.sec))
            run([*FF, "-ss", str(t), "-t", str(a.sec), "-i", f, "-vf", "fps=30," + fit, "-q:v", "3", d + "/%04d.jpg"]); vids.append((i, {"dir": f"wall/{i:02d}", "n": frames(d)}))
        else: sys.exit(f"not a video or picture: {f}")
    with ThreadPoolExecutor(4) as p: list(p.map(one, enumerate(a.media)))
    v, q, out = [m for _, m in sorted(vids, key=lambda x: x[0])], [m for _, m in sorted(pics, key=lambda x: x[0])], []
    while v or q:                                               # mix videos and pictures
        if v: out.append(v.pop(0))
        if q: out.append(q.pop(0))
    open(os.path.join(a.dir, "wall.js"), "w").write("window.WALL=" + json.dumps(out)); print(f"wall: {len(vids)} videos, {len(pics)} pictures" + ("" if len(out) >= 6 else "  (6 or more look better)"))

def render(D, out, *x): return run(["node", os.path.join(HERE, "render.mjs"), "scene.html", os.path.abspath(out), *map(str, x)], cwd=D).decode().strip().splitlines()[-1]
def scene(D):
    js = "global.window={};require(process.argv[1]);let S=window.SCENE;require(process.argv[2]);S.dur=S.dur||window.ANCHOR.length/30;console.log(JSON.stringify(S))"
    return json.loads(run(["node", "-e", js, os.path.abspath(D + "/scene.js"), os.path.abspath(D + "/anchor.js")]))
def parts(D, names, extra, dur):
    """names: (layer, ext, alpha). Renders ~5 s pieces in parallel -> {layer: concat list file}"""
    T = os.path.join(D, "parts"); fresh(T); n = max(1, math.ceil(dur / 5.2)); cut = [round(round(dur * i / n * 30) / 30, 5) for i in range(n + 1)]; jobs = []
    for l, e, al in names:
        open(f"{T}/{l}.txt", "w").write("".join(f"file '{l}_{i}.{e}'\n" for i in range(n)))
        jobs += [(l, e, al, i) for i in range(n)]
    def go(j): l, e, al, i = j; return render(D, f"{T}/{l}_{i}.{e}", "--layer", l, "--from", cut[i], "--to", cut[i + 1], *(["--alpha", "--prores"] if al else []), *extra)
    with ThreadPoolExecutor(max(2, min(8, (os.cpu_count() or 4) - 2))) as p: list(p.map(go, jobs))
    return {l: f"{T}/{l}.txt" for l, _, _ in names}
TAG = ["-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"]
TO709 = "scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=limited,format=yuv420p"
def size(a): return ["--w", a.w, "--h", a.h]

def layers(a):
    D = a.dir; dur = scene(D)["dur"]; L = parts(D, [("bg", "mp4", 0), ("mid", "mov", 1), ("front", "mov", 1)], size(a), dur); c = ["-f", "concat", "-safe", "0", "-i"]
    meta = ["-c:v", "copy", "-bsf:v", "prores_metadata=color_primaries=bt709:color_trc=bt709:colorspace=smpte170m"]
    run([*FF, *c, L["bg"], "-vf", TO709, "-c:v", "libx264", "-preset", "fast", "-crf", "11", *TAG, D + "/bg.mp4"])
    run([*FF, *c, L["front"], *meta, D + "/front.mov"])
    run([*FF, *c, L["mid"], "-i", D + "/cut.mov", "-filter_complex", f"[1:a]apad=whole_dur={dur}[a]", "-map", "0:v", "-map", "[a]", *meta, "-c:a", "pcm_s16le", "-t", str(dur), D + "/mid.mov"])
    shutil.rmtree(D + "/parts"); print(f"{D}/bg.mp4 (main track) · mid.mov (overlay, has the voice) · front.mov (overlay on top): all at 0 s, x .5, y .5, scale 1")

def cue_list(S):
    q = []; add = lambda t, s, v, why, d=0: t is not None and q.append((round(max(0, t), 2), s, v, why, round(d, 2)))
    for t in S.get("wall", {}).get("kicks", []): add(t, "whoosh", .45, "wall scrolls fast")
    if S.get("sticker"): add(S["sticker"]["at"], "popup", .5, "name sticker lands")
    if S.get("prompt"):
        add(S["prompt"]["at"], "popup", .5, "prompt box")
        for l, r, s in S["prompt"]["lines"]: add(l, "typing", .4, f'typing "{s}"', r - l); add(r + .06, "tick", .4, "send")
    add(S.get("tear"), "rip", .6, "green tears away (ripping paper)")
    if S.get("world"): add(S["world"]["at"], "whoosh", .6, "the new world opens")
    if S.get("outfit"):
        for d in (.34, .58, .72, .90, 1.10, 1.32): add(S["outfit"]["at"] + d, "clank", .5, "a plate lands (metal hit)")
        add(S["outfit"]["on"], "hit", .6, "the core lights up")
    return sorted(q)
def cues(a):
    for t, s, v, why, d in cue_list(scene(a.dir)): print(f"{t:6.2f}s  {s:7} vol {v}  {why}" + (f" ({d} s)" if d else ""))

def final(a):
    D = a.dir; S = scene(D); dur = S["dur"]; L = parts(D, [("all", "mp4", 0)], size(a), dur)
    inp = ["-f", "concat", "-safe", "0", "-i", L["all"], "-i", D + "/cut.mov"]; f = [f"[0:v]{TO709}[v]", f"[1:a]apad=whole_dur={dur},asplit[vo][sc]"]; mixin = ["[vo]"]; k = 2
    if a.music:
        inp += ["-stream_loop", "-1", "-i", a.music]; f.append(f"[{k}:a]aresample=48000,volume={a.vol}[mu];[mu][sc]sidechaincompress=threshold=0.03:ratio=6:release=400[m]"); mixin.append("[m]"); k += 1
    else: f.append("[sc]anullsink")
    missing = set()
    for t, s, v, _, d in (cue_list(S) if a.sfx else []):
        hit = next((os.path.join(a.sfx, s + e) for e in (".mp3", ".wav", ".m4a") if os.path.exists(os.path.join(a.sfx, s + e))), None)
        if not hit: missing.add(s); continue
        inp += ["-i", hit]; f.append(f"[{k}:a]aresample=48000,{f'atrim=0:{d},' if d else ''}volume={v},adelay={int(t * 1000)}:all=1[x{k}]"); mixin.append(f"[x{k}]"); k += 1
    f.append("".join(mixin) + f"amix=inputs={len(mixin)}:duration=first:normalize=0[a]")
    run([*FF, *inp, "-filter_complex", ";".join(f), "-map", "[v]", "-map", "[a]", "-t", str(dur), "-c:v", "libx264", "-preset", "slow", "-crf", "14", *TAG, "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", a.out])
    shutil.rmtree(D + "/parts"); print(f"{a.out}: {dur:.2f} s. Next: finish-export.sh {a.out} (loudness)" + (f"\nno sound file for: {', '.join(sorted(missing))}" if missing else ""))

def stills(a): print(render(a.dir, a.out, "--stills", a.times, "--w", 720, "--h", 1280))

def demo(a):
    """a drawn figure on green -> key -> wall -> scene, so the whole pipeline can be checked without a recording"""
    os.makedirs(a.dir, exist_ok=True); D = a.dir; t = os.path.join(D, "demo-src"); fresh(t)
    open(t + "/scene.html", "w").write("""<!DOCTYPE html><body style="margin:0;background:#17b34a;overflow:hidden"><svg id=s viewBox="0 0 1080 1920" style="position:absolute;width:100vw;height:100vh"></svg><script>
window.__duration=9;window.__seek=t=>{const b=Math.sin(t*1.7)*10,u=Math.max(0,Math.min(1,(t-5)/.4))*Math.max(0,Math.min(1,(6.6-t)/.4)),m=10+22*Math.abs(Math.sin(t*9));
s.innerHTML=`<g transform="translate(${b} ${b*.6})"><path d="M40 1960Q60 1430 420 1390L660 1390Q1020 1430 1040 1960Z" fill="#3a4a86"/><path d="M430 1200h220v170q-110 130-220 0z" fill="#c08d68"/><circle cx="540" cy="980" r="250" fill="#c99872"/>
<path d="M280 960q-20-330 260-330t260 330q-60-190-260-190t-260 190" fill="#201612"/><circle cx="450" cy="970" r="20" fill="#201612"/><circle cx="630" cy="970" r="20" fill="#201612"/><ellipse cx="540" cy="1105" rx="58" ry="${m}" fill="#5c2018"/>
<g transform="translate(0 ${900*(1-u)})"><path d="M1100 1500L900 760" stroke="#3a4a86" stroke-width="150"/><circle cx="880" cy="640" r="92" fill="#c99872"/></g></g>`}</script></body>""")
    print(render(t, D + "/raw.mp4", "--w", 1080, "--h", 1920))
    pics = []
    for i, (c, d) in enumerate((("0x3a86ff", "0xffbe0b"), ("0xef233c", "0x2b2d42"), ("0x118ab2", "0x06d6a0"), ("0x8338ec", "0xff006e"), ("0x111111", "0xf77f00"), ("0xfefae0", "0x606c38"), ("0x023047", "0xffb703"))):
        p = f"{t}/{i}.mp4" if i % 2 else f"{t}/{i}.png"; pics.append(p)
        run([*FF, "-f", "lavfi", "-i", f"gradients=s=480x854:c0={c}:c1={d}:x0=0:y0=0:x1=480:y1=854:speed=0.03:d=3:r=30", *(["-c:v", "libx264", "-pix_fmt", "yuv420p"] if i % 2 else ["-frames:v", "1"]), p])
    a.raw, a.start, a.end, a.speed, a.green, a.sim, a.blend, a.face = D + "/raw.mp4", 0, None, 1.0, None, .07, .09, "290,730,500,500"; key(a)
    a.media, a.sec, a.at = pics, 3, 0; wall(a); a.out, a.times = os.path.join(D, "sheet.png"), "0,1.2,2.8,3.7,5.6,7,8.2"; stills(a)

P = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); Z = P.add_subparsers(dest="cmd", required=True)
def cmd(fn, *pos): q = Z.add_parser(fn.__name__); [q.add_argument(x) for x in pos]; q.set_defaults(fn=fn); return q
cmd(init, "dir"); q = cmd(key, "raw", "dir")
for n, d in (("start", 0.0), ("end", None), ("speed", 1.15), ("sim", .07), ("blend", .09)): q.add_argument("--" + n, type=float, default=d)
q.add_argument("--green"); q.add_argument("--face")
q = cmd(wall, "dir"); q.add_argument("media", nargs="+"); q.add_argument("--sec", type=float, default=8); q.add_argument("--at", type=float, default=2, help="start second inside each clip")
cmd(stills, "dir", "out", "times"); cmd(cues, "dir"); cmd(demo, "dir")
for q in (cmd(layers, "dir"), cmd(final, "dir", "out")): q.add_argument("--w", type=int, default=1440); q.add_argument("--h", type=int, default=2560)
q.add_argument("--music"); q.add_argument("--vol", type=float, default=.12); q.add_argument("--sfx")
a = P.parse_args(); a.fn(a)
