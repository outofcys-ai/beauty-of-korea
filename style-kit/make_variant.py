#!/usr/bin/env python3
"""Build the /irworobongdo/ variant from the main web build: same film, scene 2 replaced by the new Irworobongdo."""
import re
from pathlib import Path
here = Path(__file__).resolve().parent
# repository root (style-kit/ lives inside it)
deploy = here.parent; sub = deploy / "irworobongdo"; sub.mkdir(exist_ok=True)
app = (deploy / "app.html").read_text(encoding="utf-8")
irwo = (here / "irwo2.js").read_text(encoding="utf-8")
app = app.replace("// ---------- live player", irwo + "\nSCENES[1] = sIrwo2;   // new Irworobongdo\n// ---------- live player", 1)
app = re.sub(r"const SOUNDTRACK_URL = '([^']*)';", r"const SOUNDTRACK_URL = '../\1';", app)   # share the main soundtrack file
app = app.replace("<title>한국의 美 — The Beauty of Korea (full)</title>", "<title>한국의 美 — 일월오봉도</title>")
assert "SCENES[1] = sIrwo2" in app and "'../soundtrack-" in app
(sub / "app.html").write_text(app, encoding="utf-8")
loader = (deploy / "index.html").read_text(encoding="utf-8").replace("<title>한국의 美 — The Beauty of Korea</title>", "<title>한국의 美 — 일월오봉도</title>")
(sub / "index.html").write_text(loader, encoding="utf-8")
print("irworobongdo/app.html", len(app.encode()) // 1024, "KB")
