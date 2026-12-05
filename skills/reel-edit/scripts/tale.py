# Created by Tejas — https://github.com/Tejas-pr/claude-editing-style (Apache-2.0; keep this notice, see NOTICE)
"""style-09 · Tale (storytime vlog): a story told over shuffled B-roll of yourself, titles drawn around your head.

Every overlay is a full-canvas transparent PNG (1440x2560 by default), so in Edits it goes on with
addOverlay(path, start, x=.5, y=.5, scale=1) and lines up exactly as rendered. Never re-use a file name:
Edits caches media by path, so a re-render must get a new name (arch-hook2.png, arch-hook3.png …).

    python3 tale.py arch   OUT.png "NOBODY COULD PAY" --cx 700 --apex 590 [--r 470 --c 430 --fs 124]
    python3 tale.py stack  OUT.png "THAT|NIGHT" [--top 470 --sizes 520,500]
    python3 tale.py stamp  OUT.png "401" [--top 290 --fs 420 --color "#FF4F5E"]
    python3 tale.py card   OUT.png --rows "Server=new key ✓=ok|Website=old key ✗=no" [--top 350]
    python3 tale.py card   OUT.png --spinner "Opening Payment Gateway…" --sub "please wait"
    python3 tale.py card   OUT.png --brand logo.png --name "TouchUp" --tag "Book verified makeup artists" --url "touchupapp.in"
    python3 tale.py pop    --cx .486 --cy .26            # pop-in keyframes JSON for setTransformKeyframes
    python3 tale.py check  OUT.png FRAME.png SHEET.png  # composite an overlay on a frame to check it before Edits

Arch rule: measure the head in the EDITS frame (captureFrame), not the raw clip (Edits crops differently).
cx = head centre x in px, apex = head top px - 90, c (half chord) ≈ 0.28-0.34 of the width, r ≈ 1.07 × c,
font 104-128. The text should hug the hair: the arc ends sit beside the head, not above it.
"""
import argparse, html, json, math, os, pathlib, shutil, subprocess, sys, tempfile

FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Gochi+Hand&family=Inter:wght@500;600;700'
         '&family=Playfair+Display:wght@700&display=block" rel="stylesheet">')
CREAM = "#F3EFA0"      # arched titles
BUTTER = "#EEF29B"     # big stacked titles


def chrome():
    for c in (os.environ.get("CHROME"), "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
              shutil.which("google-chrome"), shutil.which("chromium"), shutil.which("chromium-browser")):
        if c and os.path.exists(c):
            return c
    sys.exit("Chrome not found: set CHROME=/path/to/chrome")


def render(out, body, css, w, h):
    out = pathlib.Path(out).resolve()
    page = out.with_suffix(".html")
    page.write_text(f'<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>html,body{{margin:0;width:{w}px;'
                    f'height:{h}px;background:transparent;overflow:hidden}}{css}</style></head><body>{body}</body></html>')
    prof = tempfile.mkdtemp(prefix="tale-chrome-")
    subprocess.run([chrome(), "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={prof}",
                    "--default-background-color=00000000", "--virtual-time-budget=6000", f"--window-size={w},{h}",
                    f"--screenshot={out}", f"file://{page}"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    shutil.rmtree(prof, ignore_errors=True)
    print(out)


def arch(a):
    sag = a.r - math.sqrt(a.r * a.r - a.c * a.c)
    y = a.apex + sag
    css = (f"text{{font-family:'Gochi Hand';fill:{a.color};letter-spacing:6px;paint-order:stroke;stroke:rgba(0,0,0,.22);"
           "stroke-width:4px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.45))}")
    body = (f'<svg width="{a.w}" height="{a.h}" viewBox="0 0 {a.w} {a.h}"><defs><path id="arc" d="M {a.cx - a.c} {y} '
            f'A {a.r} {a.r} 0 0 1 {a.cx + a.c} {y}"/></defs><text font-size="{a.fs}"><textPath href="#arc" '
            f'startOffset="50%" text-anchor="middle">{html.escape(a.text)}</textPath></text></svg>')
    render(a.out, body, css, a.w, a.h)
    print(f"arc ends at y {y:.0f}, apex {a.apex:.0f}; content centre ≈ ({a.cx / a.w:.3f}, {(a.apex - a.fs + y) / 2 / a.h:.3f})")


def stack(a):
    lines = a.text.split("|")
    sizes = [int(s) for s in a.sizes.split(",")] + [int(a.sizes.split(",")[-1])] * len(lines)
    css = (f".w{{position:absolute;left:0;right:0;text-align:center;font-family:'Gochi Hand';color:{a.color};line-height:.82;"
           "-webkit-text-stroke:5px rgba(60,50,20,.55);text-shadow:0 8px 30px rgba(0,0,0,.45)}")
    top, body = a.top, ""
    for line, fs in zip(lines, sizes):
        body += f'<div class="w" style="top:{top}px;font-size:{fs}px">{html.escape(line)}</div>'
        top += int(fs * 0.78)
    render(a.out, body, css, a.w, a.h)


def stamp(a):
    css = (f".w{{position:absolute;left:0;right:0;top:{a.top}px;text-align:center;font-family:'Gochi Hand';font-size:{a.fs}px;"
           f"line-height:.9;color:{a.color};-webkit-text-stroke:6px rgba(60,0,0,.45);text-shadow:0 10px 30px rgba(0,0,0,.45)}}")
    render(a.out, f'<div class="w">{html.escape(a.text)}</div>', css, a.w, a.h)


def card(a):
    css = (f".card{{position:absolute;left:50%;top:{a.top}px;transform:translateX(-50%);background:#fff;border-radius:40px;"
           "box-shadow:0 18px 50px rgba(0,0,0,.35);box-sizing:border-box;font-family:Inter}"
           ".r{display:flex;align-items:center;justify-content:space-between;font-size:54px;font-weight:700;color:#0a0a0a;"
           "padding:14px 0;gap:60px}.r+.r{border-top:3px solid #eee}.k{font-weight:600;font-size:46px}"
           ".ok{color:#1f9d55}.no{color:#e0323f}.mid{color:#0a0a0a}"
           ".t{font-weight:700;font-size:52px;color:#0a0a0a;white-space:nowrap}.s{font-weight:500;font-size:34px;color:#8a8a8a;margin-top:8px}"
           f".wm{{font-family:'Playfair Display';font-weight:700;font-size:104px;letter-spacing:-.025em;color:#0a0a0a}}"
           f".tag{{font-weight:600;font-size:40px;color:{a.accent}}}.url{{font-weight:500;font-size:32px;color:#6b6b6b}}")
    if a.rows:
        rows = ""
        for r in a.rows.split("|"):
            left, right, tone = (r.split("=") + ["", "mid"])[:3]
            rows += f'<div class="r"><span>{html.escape(left)}</span><span class="k {tone}">{html.escape(right)}</span></div>'
        body = f'<div class="card" style="width:900px;padding:40px 60px">{rows}</div>'
    elif a.spinner:
        body = (f'<div class="card" style="width:1060px;padding:44px 56px;display:flex;align-items:center;gap:40px">'
                f'<svg width="130" height="130" viewBox="0 0 130 130"><circle cx="65" cy="65" r="50" fill="none" stroke="#eee" '
                f'stroke-width="14"/><circle cx="65" cy="65" r="50" fill="none" stroke="{a.accent}" stroke-width="14" '
                f'stroke-linecap="round" stroke-dasharray="90 400" transform="rotate(-40 65 65)"/></svg>'
                f'<div><div class="t">{html.escape(a.spinner)}</div><div class="s">{html.escape(a.sub or "")}</div></div></div>')
    elif a.brand:
        logo = pathlib.Path(a.brand).resolve()
        body = (f'<div class="card" style="padding:40px 64px 44px;display:flex;flex-direction:column;align-items:center;gap:14px">'
                f'<div style="display:flex;align-items:center;gap:26px"><img src="file://{logo}" style="height:120px">'
                f'<span class="wm">{html.escape(a.name or "")}</span></div><div class="tag">{html.escape(a.tag or "")}</div>'
                f'<div class="url">{html.escape(a.url or "")}</div></div>')
    else:
        sys.exit("card needs --rows, --spinner or --brand")
    render(a.out, body, css, a.w, a.h)


def pop(a):
    """Pop-in about the content centre (cx, cy in canvas fractions): 0.85 → 1.04 → 1 over 0.22 s.
    The PNG is full-canvas, so scaling it about the canvas centre would slide the content; the clip centre must
    move to e = c + (0.5 − c)·s for the content to stay put."""
    kf = []
    for t, s in ((0, .85), (.12, 1.04), (.22, 1)):
        kf.append({"time": t, "x": round(a.cx + (.5 - a.cx) * s, 4), "y": round(a.cy + (.5 - a.cy) * s, 4), "scale": s})
    print(json.dumps(kf))


def check(a):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", a.frame, "-i", a.out, "-filter_complex",
                    f"[0]scale={a.w}:{a.h}[b];[b][1]overlay,scale=540:960", a.sheet], check=True)
    print(a.sheet)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)

    def base(name, text=True):
        q = sub.add_parser(name)
        if name != "pop":
            q.add_argument("out")
        if text:
            q.add_argument("text")
        q.add_argument("--w", type=int, default=1440)
        q.add_argument("--h", type=int, default=2560)
        return q
    q = base("arch"); q.add_argument("--cx", type=float, required=True); q.add_argument("--apex", type=float, required=True)
    q.add_argument("--r", type=float, default=470); q.add_argument("--c", type=float, default=430)
    q.add_argument("--fs", type=float, default=120); q.add_argument("--color", default=CREAM); q.set_defaults(f=arch)
    q = base("stack"); q.add_argument("--top", type=int, default=470); q.add_argument("--sizes", default="520,500")
    q.add_argument("--color", default=BUTTER); q.set_defaults(f=stack)
    q = base("stamp"); q.add_argument("--top", type=int, default=290); q.add_argument("--fs", type=int, default=420)
    q.add_argument("--color", default="#FF4F5E"); q.set_defaults(f=stamp)
    q = base("card", text=False); q.add_argument("--top", type=int, default=350); q.add_argument("--accent", default="#a85f66")
    for k in ("rows", "spinner", "sub", "brand", "name", "tag", "url"):
        q.add_argument(f"--{k}")
    q.set_defaults(f=card)
    q = base("pop", text=False); q.add_argument("--cx", type=float, default=.5); q.add_argument("--cy", type=float, required=True)
    q.set_defaults(f=pop)
    q = base("check", text=False); q.add_argument("frame"); q.add_argument("sheet"); q.set_defaults(f=check)
    a = p.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
