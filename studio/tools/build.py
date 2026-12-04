"""Build one kdl19l reel.
usage: python build.py <slug> <clipname e.g. 2026-12-03_clip01> <cut_seconds> <config.json> [--preview t1,t2,...]
Uses /home/claude/engine (engine), /home/claude/kdl/fonts, repo characters, demucs voice stem from /home/claude/triage/sep.
Output: /home/claude/reels/<slug>/<slug>.mp4
"""
import sys, os, json, shutil, subprocess
slug, clip, cut, cfgp = sys.argv[1], sys.argv[2], float(sys.argv[3]), sys.argv[4]
prev = None
if len(sys.argv) > 6 and sys.argv[5] == '--preview':
    prev = sys.argv[6].split(',')
d = f"/home/claude/reels/{slug}"
os.makedirs(d, exist_ok=True)
shutil.copy("/home/claude/engine/index.html", f"{d}/index.html")
shutil.copy("/home/claude/engine/mg.js", f"{d}/mg.js")
shutil.copy("/home/claude/engine/hero.js", f"{d}/hero.js")
shutil.copy("/home/claude/engine/sym3.js", f"{d}/sym3.js")
if not os.path.exists(f"{d}/fonts"):
    shutil.copytree("/home/claude/kdl/fonts", f"{d}/fonts")
if not os.path.exists(f"{d}/chars"):
    shutil.copytree("/home/claude/kdl19l-media/studio/characters", f"{d}/chars", ignore=shutil.ignore_patterns('raw', '*.jpg'))
if not os.path.exists(f"{d}/icons"):
    shutil.copytree("/home/claude/icons", f"{d}/icons")
cfg = json.load(open(cfgp))
def P(x):
    if isinstance(x, list): return x
    out = []
    for tok in x.split():
        k = tok.endswith('*'); tok = tok.rstrip('*'); w, t = tok.rsplit('@', 1)
        out.append([w, float(t), 1] if k else [w, float(t)])
    return out
for b in cfg["bayts"]:
    b["a"] = P(b["a"]); b["b"] = P(b.get("b", []))
dur = round(cut + 0.45, 2)
cfg["dur"] = dur
json.dump(cfg, open(f"{d}/config.json", "w"), ensure_ascii=False)
import glob as _g
_src = (_g.glob(f"/home/claude/kdl19l-media/inbox/{clip}.*") + _g.glob(f"/home/claude/kdl19l-media/done/{clip}.*"))
voc = _src[0] if _src else f"/home/claude/triage/{clip}.wav"
if os.environ.get("KDL_VOCALS") == "1":
    voc = f"/home/claude/triage/sep/htdemucs/{clip}/vocals.wav"
if not os.path.exists(voc):
    src = f"/home/claude/triage/{clip}.wav"
    subprocess.run(["python3", "-m", "demucs", "--two-stems=vocals", "-n", "htdemucs", "-o", "/home/claude/triage/sep", src], check=True, capture_output=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", voc, "-af",
                f"atrim=0:{cut},afade=t=in:d=0.04,afade=t=out:st={cut-0.15}:d=0.15,highpass=f=70,loudnorm=I=-15:TP=-1.5:LRA=11,apad=whole_dur={dur}",
                "-ar", "48000", "-ac", "2", f"{d}/audio.wav"], check=True)
R = "/home/claude/kdl_tools/render.py"
if prev:
    subprocess.run(["python3", R, d, "preview", *prev], check=True)
    print("preview", f"{d}/sheet/preview.png")
else:
    subprocess.run(["python3", R, d, "video", f"{d}/silent.mp4", "30"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{d}/silent.mp4", "-i", f"{d}/audio.wav", "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"{d}/{slug}.mp4"], check=True)
    print("done", f"{d}/{slug}.mp4", dur)
