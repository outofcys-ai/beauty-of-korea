# Builds (1) check.html for frame checks and (2) the self-contained live player HTML.
import base64, re
from pathlib import Path
here = Path(__file__).resolve().parent
files = ["timeline.js", "scene.js", "extras.js", "audio.js"]
# the main film (no SCENE_LIST) gets the three.js gold-dragon scene; generated pieces stay 2D and light
if "SCENE_LIST" not in (here / "timeline.js").read_text(encoding="utf-8") and (here / "dragon3d.js").exists():
    files = ["three.min.js"] + files[:3] + ["dragon3d.js"] + files[3:]
js = "\n".join((here / f).read_text(encoding="utf-8") for f in files)
(here / "check.html").write_text(f'<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0"><canvas id="c" width="1920" height="1080"></canvas><script>{js}</script></body></html>', encoding="utf-8")
G = '"Gungsuh","궁서","궁서체","GungSeo","GungsuhChe","Batang","바탕",serif'
live = js.replace('"Noto Serif CJK KR", serif', G).replace('"Noto Sans CJK KR", sans-serif', G)
live = live.replace("'900 190px ", "'190px ").replace("'500 40px ", "'40px ").replace("'500 44px ", "'48px ")
tpl = (here / "player_template.html").read_text(encoding="utf-8")
a = tpl.index("<script>") + len("<script>"); b = tpl.index("const MUSIC_B64")
end = tpl.index("\n", tpl.index("const MUSIC_B64"))
mus = base64.b64encode((here / "music_100.m4a").read_bytes()).decode()
bell = base64.b64encode((here / "bell.mp3").read_bytes()).decode()
out = tpl[:a] + "\n" + live + f"\nconst MUSIC_B64 = '{mus}';\nconst BELL_B64 = '{bell}';\n" + tpl[end:]
out = out.replace("0.0 / 30s", "0.0 / 100s").replace("const POSTER = 5.5;", "const POSTER = 8.0;")
out = out.replace("<title>한국의 美 — The Beauty of Korea</title>", "<title>한국의 美 — The Beauty of Korea (full)</title>")
# player: start music + picture immediately; the code-made SFX join as soon as they are synthesised
old_prep = out[out.index("  let mbuf = null, msrc = null;"):out.index("  function play() {")]
new_prep = """  let mbuf = null, msrc = null, sfxPending = null;
  async function prepareAudio() {
    if (audioOK !== null) return;
    try {
      btn.textContent = '음악 준비 중…';
      ac = new (window.AudioContext || window.webkitAudioContext)(); await ac.resume();
      const dec = b64 => ac.decodeAudioData(Uint8Array.from(atob(b64), ch => ch.charCodeAt(0)).buffer);
      mbuf = await dec(MUSIC_B64);
      audioOK = true;
      sfxPending = renderSoundtrack({ sfxOnly: true }).then(dec).then(b => { buf = b; if (playing) startSfx(); }).catch(() => {});
    } catch (e) { audioOK = false; console.warn('audio unavailable, playing silently', e); }
  }
  function startSfx() {
    if (!buf || src) return;
    src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination);
    src.start(ac.currentTime + 0.02, Math.min(DUR, now() + 0.02));
  }
"""
out = out.replace(old_prep, new_prep)
out = out.replace("if (audioOK) { src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); msrc = ac.createBufferSource(); msrc.buffer = mbuf; msrc.connect(ac.destination); const at = ac.currentTime + 0.05; src.start(at, offset); msrc.start(at, offset); }",
  "if (audioOK) { msrc = ac.createBufferSource(); msrc.buffer = mbuf; const mg = ac.createGain(); mg.gain.value = MUSIC_VOL; msrc.connect(mg).connect(ac.destination); msrc.start(0, offset); }")
out = out.replace("clock0 = clockNow() - offset; playing = true; started = true;", "clock0 = clockNow() - offset; playing = true; started = true; if (audioOK) startSfx();")
assert "startSfx();" in out and "sfxPending" in out
# master limiter in the player so music + bell never clip
pi = out.index("// ---------- live player")
pl = out[pi:]
pl = pl.replace("let mbuf = null, msrc = null, sfxPending = null;", "let mbuf = null, msrc = null, sfxPending = null, master = null;")
pl = pl.replace("ac = new (window.AudioContext || window.webkitAudioContext)(); await ac.resume();",
  "ac = new (window.AudioContext || window.webkitAudioContext)(); await ac.resume();\n      master = ac.createDynamicsCompressor(); master.threshold.value = -3; master.knee.value = 3; master.ratio.value = 20; master.attack.value = 0.002; master.release.value = 0.25; master.connect(ac.destination);")
pl = pl.replace(".connect(ac.destination)", ".connect(master)").replace("master.connect(master)", "master.connect(ac.destination)")
out = out[:pi] + pl
assert "createDynamicsCompressor" in out
# overlay controls: the picture always fills and centres in the whole window; the bar floats on top and hides after 3 s idle
out = out.replace("#wrap{position:fixed;inset:0 0 56px 0;", "#wrap{position:fixed;inset:0;")
out = out.replace("#ov{position:fixed;inset:0 0 56px 0;", "#ov{position:fixed;inset:0;")
out = out.replace("#ui{position:fixed;left:0;right:0;bottom:0;height:56px;display:flex;gap:14px;align-items:center;padding:0 18px;background:#111}",
  "#ui{position:fixed;left:0;right:0;bottom:0;height:72px;display:flex;gap:14px;align-items:center;padding:12px 22px 0;"
  "background:linear-gradient(to top,rgba(0,0,0,.75),rgba(0,0,0,0));transition:opacity .5s ease;z-index:5}"
  "\nbody.idle #ui{opacity:0;pointer-events:none} body.idle{cursor:none}")
assert "body.idle #ui" in out and "#wrap{position:fixed;inset:0;" in out
idle = """
// hide the control bar after 0.5 s without touch / mouse / key while playing
(function () {
  let timer = null;
  const wake = () => {
    document.body.classList.remove('idle'); clearTimeout(timer);
    timer = setTimeout(() => { if (document.getElementById('play').textContent.indexOf('일시정지') >= 0) document.body.classList.add('idle'); }, 500);
  };
  ['mousemove', 'mousedown', 'touchstart', 'keydown', 'wheel'].forEach(e => document.addEventListener(e, wake, { passive: true }));
  // re-arm whenever playback starts or stops
  new MutationObserver(wake).observe(document.getElementById('play'), { childList: true, characterData: true, subtree: true });
  wake();
})();
"""
out = out.replace("</script></body></html>", idle + "</script></body></html>")
# fullscreen on first play (needs a tap), fullscreen button + F key, landscape lock where allowed, rotate hint in portrait
out = out.replace('<meta name="viewport" content="width=device-width,initial-scale=1">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
  '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">')
out = out.replace('<span id="info">0.0 / 100s</span></div>', '<span id="info">0.0 / 100s</span><button id="fs" title="전체화면 (F)">⛶</button></div>'
  '\n<div id="rot">📱↻<span>가로로 돌리면 화면을 꽉 채워서 볼 수 있어요</span></div>')
out = out.replace("</style>", "#fs{background:transparent;color:#F3D98B;border:1px solid #D9A441;padding:6px 12px;font-size:18px}"
  "\n#rot{position:fixed;left:50%;top:18px;transform:translateX(-50%);display:none;align-items:center;gap:10px;padding:10px 16px;border-radius:22px;"
  "background:rgba(0,0,0,.7);color:#F3D98B;font-size:22px;z-index:6;transition:opacity .6s}#rot span{font-size:14px;color:#eee;white-space:nowrap}#rot{white-space:nowrap}button{white-space:nowrap;flex:none}"
  "@media (max-width:520px){#ui{gap:8px;padding-left:12px;padding-right:12px}#info{min-width:0;font-size:12px}#play{padding:8px 12px}}"
  "\nhtml,body{overscroll-behavior:none} #ui{padding-bottom:env(safe-area-inset-bottom)}\n</style>")
assert '<button id="fs"' in out and 'id="rot"' in out
fs = """
// ---------- fullscreen ----------
(function () {
  const root = document.documentElement;
  const isFS = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  async function enterFS() {
    try {
      if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' });
      else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
    } catch (e) {}
    try { if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape'); } catch (e) {}   // Android only
  }
  function exitFS() { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} }
  const toggleFS = () => (isFS() ? exitFS() : enterFS());
  document.getElementById('fs').addEventListener('click', e => { e.stopPropagation(); toggleFS(); });
  document.addEventListener('keydown', e => { if (e.key === 'f' || e.key === 'F') toggleFS(); });
  // the first tap on play also goes fullscreen (browsers only allow it from a tap or click)
  let first = true;
  const firstPlay = () => { if (first) { first = false; enterFS(); } };
  ['play', 'ov', 'c'].forEach(id => document.getElementById(id).addEventListener('click', firstPlay, true));
  // portrait phone: suggest rotating (iPhone cannot be rotated automatically)
  const rot = document.getElementById('rot');
  let hideT = null;
  function checkRot() {
    const portrait = window.innerHeight > window.innerWidth && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    if (portrait) { rot.style.display = 'flex'; rot.style.opacity = 1; clearTimeout(hideT); hideT = setTimeout(() => { rot.style.opacity = 0; }, 5000); }
    else rot.style.display = 'none';
  }
  window.addEventListener('resize', checkRot); window.addEventListener('orientationchange', checkRot); checkRot();
})();
"""
out = out.replace("</script></body></html>", fs + "</script></body></html>")
# play overlay: tell the viewer there is sound
out = out.replace('<div id="ov">▶<span>눌러서 재생</span></div>',
  '<div id="ov">▶<span>눌러서 재생</span><em>🔊 음악과 종소리가 함께 흘러나와요<b> · </b><i>소리를 켜고 감상해 주세요</i></em></div>')
out = out.replace("</style>", "#ov em{font-style:normal;font-size:16px;margin-top:14px;padding:8px 16px;border-radius:20px;"
  "background:rgba(0,0,0,.55);color:#F3D98B;letter-spacing:.5px;text-align:center;max-width:90vw;animation:none}"
  "\n#ov em b,#ov em i{font-weight:normal;font-style:normal}@media (max-width:520px){#ov em{font-size:13px}#ov em b{display:none}#ov em i{display:block;margin-top:2px}}\n</style>")
assert '<em>🔊' in out
(here / "beauty_of_korea_full_live.html").write_text(out, encoding="utf-8")
print("check.html + live", len(out) // 1024, "KB")
