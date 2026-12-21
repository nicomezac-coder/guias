"""Grava o tour (?tour=1) de cada amostra em a/d/<codigo>.json e salva v/<codigo>.mp4.
Regrava quando o JSON muda (hash em v/<codigo>.hash). Roda no GitHub Actions."""
import asyncio, glob, hashlib, json, os, subprocess, sys, shutil, urllib.parse
from playwright.async_api import async_playwright
BASE = "http://localhost:8000"
ONLY = [c for c in os.environ.get("CODIGOS", "").replace(",", " ").split() if c]
os.makedirs("v", exist_ok=True)

def pendentes():
    out = []
    for f in sorted(glob.glob("a/d/*.json")):
        c = os.path.basename(f)[:-5]
        if ONLY and c not in ONLY: continue
        raw = open(f, "rb").read()
        h = hashlib.sha1(raw).hexdigest()  # só o JSON da amostra: mudar o motor não regrava tudo
        hf = f"v/{c}.hash"
        if not ONLY and os.path.exists(f"v/{c}.mp4") and os.path.exists(hf) and open(hf).read().strip() == h: continue
        try: d = json.loads(raw)
        except Exception: continue
        out.append((c, d, h))
    return out

async def gravar(p, c, d, h):
    tmp = f"/tmp/rec_{c}"; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    b = await p.chromium.launch()
    ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True,
        user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        locale="pt-BR")
    pg = await ctx.new_page()
    # o tour termina indo para o Google; no vídeo paramos no cartão de avaliação
    await pg.route("https://search.google.com/**", lambda r: r.abort())
    await pg.route("https://www.google.com/maps/**", lambda r: r.abort())
    cdp = await ctx.new_cdp_session(pg)
    frames = []
    async def on_frame(ev):
        frames.append((ev["metadata"]["timestamp"], ev["data"]))
        try: await cdp.send("Page.screencastFrameAck", {"sessionId": ev["sessionId"]})
        except Exception: pass
    cdp.on("Page.screencastFrame", lambda ev: asyncio.ensure_future(on_frame(ev)))
    url = f"{BASE}/a/?c={c}&n={urllib.parse.quote(d.get('nome',''))}&r={d.get('regiao','centro')}"
    await pg.goto(url, wait_until="networkidle", timeout=60000)
    await pg.wait_for_timeout(1500)
    await cdp.send("Page.startScreencast", {"format": "jpeg", "quality": 88, "maxWidth": 780, "maxHeight": 1688, "everyNthFrame": 1})
    await pg.evaluate("history.replaceState(null,'',location.href+'&tour=1')")
    await pg.reload(wait_until="networkidle", timeout=60000)
    await pg.wait_for_timeout(18300)
    await cdp.send("Page.stopScreencast")
    await ctx.close(); await b.close()
    import base64
    frames.sort()
    lst = open(f"{tmp}/list.txt", "w")
    for i, (t, data) in enumerate(frames):
        fn = f"{tmp}/{i:05d}.jpg"; open(fn, "wb").write(base64.b64decode(data))
        dur = (frames[i+1][0] - t) if i + 1 < len(frames) else 0.5
        lst.write(f"file '{fn}'\nduration {max(dur,0.001):.4f}\n")
    lst.write(f"file '{tmp}/{len(frames)-1:05d}.jpg'\n"); lst.close()
    mp4 = f"v/{c}.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{tmp}/list.txt",
                    "-vf", "scale=720:-2,fps=30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "26",
                    "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", mp4], check=True)
    open(f"v/{c}.hash", "w").write(h)
    print(c, len(frames), "quadros", os.path.getsize(mp4) // 1024, "KB")

async def main():
    todo = pendentes(); print(len(todo), "vídeos para gravar")
    async with async_playwright() as p:
        for c, d, h in todo:
            try: await gravar(p, c, d, h)
            except Exception as e: print("ERRO", c, e, file=sys.stderr)
asyncio.run(main())
