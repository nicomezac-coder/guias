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
        h = hashlib.sha1(raw + open("a/engine.js", "rb").read()).hexdigest()
        hf = f"v/{c}.hash"
        if not ONLY and os.path.exists(f"v/{c}.mp4") and os.path.exists(hf) and open(hf).read().strip() == h: continue
        try: d = json.loads(raw)
        except Exception: continue
        out.append((c, d, h))
    return out

async def gravar(p, c, d, h):
    tmp = f"/tmp/rec_{c}"; shutil.rmtree(tmp, ignore_errors=True)
    b = await p.chromium.launch()
    ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True,
        user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        locale="pt-BR", record_video_dir=tmp, record_video_size={"width": 780, "height": 1688})
    pg = await ctx.new_page()
    # o tour termina indo para o Google; no vídeo paramos no cartão de avaliação
    await pg.route("https://search.google.com/**", lambda r: r.abort())
    await pg.route("https://www.google.com/maps/**", lambda r: r.abort())
    url = f"{BASE}/a/?c={c}&n={urllib.parse.quote(d.get('nome',''))}&r={d.get('regiao','centro')}&tour=1"
    await pg.goto(url, wait_until="networkidle", timeout=60000)
    await pg.wait_for_timeout(18300)
    await ctx.close(); await b.close()
    webm = glob.glob(tmp + "/*.webm")[0]
    mp4 = f"v/{c}.mp4"
    # corta o carregamento inicial (~1,5 s) e gera H.264 leve para WhatsApp
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "1.2", "-i", webm, "-vf", "scale=540:-2,fps=30",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", mp4], check=True)
    open(f"v/{c}.hash", "w").write(h)
    print(c, os.path.getsize(mp4) // 1024, "KB")

async def main():
    todo = pendentes(); print(len(todo), "vídeos para gravar")
    async with async_playwright() as p:
        for c, d, h in todo:
            try: await gravar(p, c, d, h)
            except Exception as e: print("ERRO", c, e, file=sys.stderr)
asyncio.run(main())
