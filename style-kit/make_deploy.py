#!/usr/bin/env python3
"""Build the fast web version from the self-contained live HTML.

- Renders the bell + reverb track exactly as the page does, mixes it with the music (music 50 %, bell 120 %),
  and encodes one finished soundtrack file named by its content hash (cacheable, never stale).
- Writes deploy/app.html without any embedded audio: the picture appears after ~22 KB, and the soundtrack is
  fetched in the background as soon as the page opens.
"""
import base64, hashlib, re, subprocess, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
# repository root (style-kit/ lives inside it)
deploy = here.parent
src = (here / "beauty_of_korea_full_live.html").read_text(encoding="utf-8")

# 1-2. the finished soundtrack is rebuilt only when something that affects the sound changes, and is named
# by those inputs, so returning visitors keep using their cached copy (the reverb uses random noise, so
# re-rendering the same sound would otherwise produce a new file every time)
import re as _re
tl = (here / "timeline.js").read_text(encoding="utf-8")
audio_consts = "\n".join(l for l in tl.splitlines() if _re.search(r"BELL|MUSIC_VOL|TITLE_BELL|const DUR", l))
key = hashlib.sha1((here / "audio.js").read_bytes() + (here / "bell.mp3").read_bytes() + (here / "music_100.m4a").read_bytes() + audio_consts.encode()).hexdigest()[:10]
name = f"soundtrack-{key}.m4a"
if not (deploy / name).exists():
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page()
        pg.goto((here / "beauty_of_korea_full_live.html").as_uri()); pg.wait_for_timeout(300)
        (here / "sfx_full.wav").write_bytes(base64.b64decode(pg.evaluate("renderSoundtrack({sfxOnly:true})")))
        music_vol = pg.evaluate("MUSIC_VOL"); dur = pg.evaluate("DUR")
        b.close()
    tmp = here / "_soundtrack.m4a"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(here / "music_100.m4a"), "-i", str(here / "sfx_full.wav"),
        "-filter_complex", f"[0:a]aresample=48000,volume={music_vol}[m];[1:a]aresample=48000[s];"
        f"[m][s]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.95:level=false,atrim=0:{dur}[a]",
        "-map", "[a]", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(tmp)], check=True)
    tmp.replace(deploy / name)
    print("soundtrack rebuilt")
else:
    print("soundtrack unchanged, reusing", name)
for old in deploy.glob("soundtrack-*.m4a"):
    if old.name != name: old.unlink()

# 3. app.html without embedded audio
out = re.sub(r"\nconst MUSIC_B64 = '[^']*';\n", f"\nconst SOUNDTRACK_URL = '{name}';\n", src)
out = re.sub(r"const BELL_B64 = '[^']*';\n", "", out)
assert "MUSIC_B64 = '" not in out and "BELL_B64 = '" not in out
# start downloading the soundtrack the moment the page opens
out = out.replace("// ---------- live player", "const SOUNDTRACK_BYTES = fetch(SOUNDTRACK_URL).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); });\n// ---------- live player", 1)
old_dec = """      const dec = b64 => ac.decodeAudioData(Uint8Array.from(atob(b64), ch => ch.charCodeAt(0)).buffer);
      mbuf = await dec(MUSIC_B64);
      audioOK = true;
      sfxPending = renderSoundtrack({ sfxOnly: true }).then(dec).then(b => { buf = b; if (playing) startSfx(); }).catch(() => {});"""
new_dec = """      mbuf = await ac.decodeAudioData((await SOUNDTRACK_BYTES).slice(0));   // finished mix: music + bells
      audioOK = true;"""
assert old_dec in out; out = out.replace(old_dec, new_dec)
a = "mg.gain.value = MUSIC_VOL;"; assert a in out; out = out.replace(a, "mg.gain.value = 1;")
a = "if (audioOK) startSfx();"; assert a in out; out = out.replace(a, "")
(deploy / "app.html").write_text(out, encoding="utf-8")
print(f"app.html {len(out.encode()) // 1024} KB, {name} {(deploy / name).stat().st_size // 1024} KB")
