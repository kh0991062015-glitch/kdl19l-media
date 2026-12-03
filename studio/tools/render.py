"""Render index.html frames with Chromium. Usage:
  python render.py <project_dir> preview t1 t2 ...   -> sheet/preview.png
  python render.py <project_dir> video out.mp4 [fps]
"""
import sys, os, base64, subprocess, threading, http.server, functools, socketserver
from playwright.sync_api import sync_playwright

proj = os.path.abspath(sys.argv[1]); mode = sys.argv[2]
Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=proj)
Handler.log_message = lambda *a: None
srv = socketserver.TCPServer(("127.0.0.1", 0), Handler); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto(f"http://127.0.0.1:{port}/index.html")
    pg.evaluate("window.ready")
    grab = "t=>{drawFrame(t);return document.getElementById('c').toDataURL('image/jpeg',0.93)}"
    if mode == "preview":
        ts = [float(x) for x in sys.argv[3:]]
        os.makedirs(f"{proj}/sheet/pv", exist_ok=True)
        files = []
        for i, t in enumerate(ts):
            f = f"{proj}/sheet/pv/{i:02d}.jpg"
            open(f, "wb").write(base64.b64decode(pg.evaluate(grab, t).split(",")[1])); files.append(f)
        cols = 4
        args = ["ffmpeg", "-v", "error", "-y"]
        for f in files: args += ["-i", f]
        n = len(files); rows = (n + cols - 1) // cols
        flt = "".join(f"[{i}:v]scale=270:480,drawtext=text='{ts[i]:.2f}':x=8:y=8:fontsize=22:fontcolor=yellow[v{i}];" for i in range(n))
        layout = "|".join(f"{(i%cols)*270}_{(i//cols)*480}" for i in range(n))
        flt += "".join(f"[v{i}]" for i in range(n)) + f"xstack=inputs={n}:layout={layout}:fill=black"
        subprocess.run(args + ["-filter_complex", flt, "-frames:v", "1", f"{proj}/sheet/preview.png"], check=True)
    else:
        out = sys.argv[3]; fps = int(sys.argv[4]) if len(sys.argv) > 4 else 30
        dur = pg.evaluate("window.DUR"); n = int(round(dur * fps))
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
        for i in range(n):
            ff.stdin.write(base64.b64decode(pg.evaluate(grab, i / fps).split(",")[1]))
        ff.stdin.close(); ff.wait()
        print("frames", n)
    b.close()
srv.shutdown()
