// "The Beauty of Korea": 8 cinematic scenes of traditional motifs. Pure function of t via seek(t).
const W = 1920, H = 1080, TAU = Math.PI * 2;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
const OFF = [mk(), mk()];
const K = {
  gold: '#D9A441', goldL: '#F3D98B', jade: '#2E7D5B', jadeL: '#7FC3A2', red: '#A8322D', blue: '#2A4F8F',
  ink: '#07080C', ivory: '#F2EEE6', navy: '#0B1530',
};
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const ease = x => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outExp = x => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const spring = x => (x <= 0 ? 0 : 1 - Math.exp(-6 * x) * Math.cos(8 * x));
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lerp = (a, b, m) => a + (b - a) * m;

function glow(c, x, y, r, col, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalAlpha = 1;
}
function dust(c, t, n, seed, col, a) {
  c.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const x = (rnd(i + seed) * W + t * (8 + rnd(i + seed + 9) * 20)) % W;
    const y = (rnd(i + seed + 3) * H - t * (6 + rnd(i + seed + 5) * 14) + H * 4) % H;
    c.globalAlpha = a * (0.3 + 0.7 * Math.abs(Math.sin(t * 1.3 + i)));
    c.beginPath(); c.arc(x, y, 1 + rnd(i + seed + 7) * 2.2, 0, TAU); c.fill();
  }
  c.globalAlpha = 1;
}
// camera push: scale s about (cx, cy), drifting to screen centre
function push(c, s, cx, cy) { c.setTransform(s, 0, 0, s, W / 2 - s * cx, H / 2 - s * cy); }

// ---------- 1. dark round hall, light through the oculus ----------
function sHall(c, u, t) {
  push(c, lerp(1, 1.22, ease(u)), 960, lerp(520, 540, u));
  c.fillStyle = K.ink; c.fillRect(-200, -200, W + 400, H + 400);
  const wall = c.createLinearGradient(0, 160, 0, 700); wall.addColorStop(0, '#15161B'); wall.addColorStop(1, '#0C0D11');
  c.fillStyle = wall; c.fillRect(-200, 160, W + 400, 540);
  for (let k = -1; k <= 9; k++) {                          // carved panels with dragon roundels
    const x = 80 + k * 220, y = 300;
    c.fillStyle = '#1B1C22'; c.fillRect(x, y, 150, 300);
    c.strokeStyle = '#2A2B33'; c.lineWidth = 3; c.strokeRect(x + 10, y + 10, 130, 280);
    c.beginPath(); for (let q = 0; q <= 40; q++) { const a = q / 40 * TAU * 1.6, r = 46 * (1 - q / 60); c.lineTo(x + 75 + r * Math.cos(a), y + 150 + r * Math.sin(a)); } c.stroke();
  }
  const fl = c.createLinearGradient(0, 700, 0, H); fl.addColorStop(0, '#16171C'); fl.addColorStop(1, '#050507');
  c.fillStyle = fl; c.fillRect(-200, 700, W + 400, 600);
  // oculus and its beam
  const open = smooth(u * 1.3);
  c.fillStyle = '#0A0A0D'; c.fillRect(-200, -200, W + 400, 300);
  const sky = c.createLinearGradient(0, 40, 0, 140); sky.addColorStop(0, '#C9D6DE'); sky.addColorStop(1, '#6F8594');
  c.save(); c.globalAlpha = 0.2 + 0.8 * open; c.fillStyle = sky;
  c.beginPath(); c.ellipse(960, 92, 560, 64, 0, 0, TAU); c.fill(); c.restore();
  c.save(); c.globalAlpha = 0.16 * open; c.fillStyle = '#E8EEF2';
  c.beginPath(); c.moveTo(500, 100); c.lineTo(1420, 100); c.lineTo(1250, 760); c.lineTo(670, 760); c.closePath(); c.fill(); c.restore();
  // the folding screen at the far wall begins to glow
  const lit = smooth((u - 0.3) / 0.5);
  c.fillStyle = '#100F0C'; c.fillRect(800, 440, 320, 190);
  c.save(); c.globalAlpha = lit; drawIrwoMini(c, 810, 450, 300, 170, t); c.restore();
  glow(c, 960, 540, 380, 'rgba(240,200,120,0.55)', 0.6 * lit);
  c.fillStyle = '#0E0E12'; c.fillRect(760, 630, 400, 22); c.fillRect(780, 652, 360, 70);   // altar
  dust(c, t, 60, 10, '#EDE6D6', 0.6 * open);
}
function drawIrwoMini(c, x, y, w, h, t) {
  c.fillStyle = '#20345A'; c.fillRect(x, y, w, h);
  c.fillStyle = '#2C7A6E';
  [[0.1, 0.55], [0.3, 0.35], [0.5, 0.15], [0.7, 0.35], [0.9, 0.55]].forEach(([px, py]) => {
    c.beginPath(); c.moveTo(x + (px - 0.13) * w, y + h * 0.8); c.quadraticCurveTo(x + px * w, y + h * (py - 0.15), x + (px + 0.13) * w, y + h * 0.8); c.fill();
  });
  c.fillStyle = '#C8342B'; c.beginPath(); c.arc(x + w * 0.78, y + h * 0.2, h * 0.09, 0, TAU); c.fill();
  c.fillStyle = K.ivory; c.beginPath(); c.arc(x + w * 0.22, y + h * 0.2, h * 0.08, 0, TAU); c.fill();
  c.fillStyle = '#7FC3C6'; c.fillRect(x, y + h * 0.8, w, h * 0.2);
}

// ---------- 2. sun, moon and five peaks ----------
const PEAKS = [[960, 250, 260], [640, 380, 210], [1280, 380, 210], [330, 500, 190], [1590, 500, 190]];
function sIrwo(c, u, t) {
  push(c, lerp(1.06, 1.0, ease(u)), 960, 560);
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0E1730'); sky.addColorStop(1, '#2A3556');
  c.fillStyle = sky; c.fillRect(-200, -200, W + 400, H + 400);
  const b = spring((u - 0.05) / 0.5);
  glow(c, 1560, 210, 260, 'rgba(230,70,50,0.6)', b); c.fillStyle = '#C8342B'; c.beginPath(); c.arc(1560, 210, 86 * b, 0, TAU); c.fill();
  glow(c, 360, 210, 240, 'rgba(240,240,255,0.5)', b); c.fillStyle = K.ivory; c.beginPath(); c.arc(360, 210, 76 * b, 0, TAU); c.fill();
  PEAKS.forEach(([x, top, hw], i) => {
    const r = spring((u - 0.1 * i) / 0.7), yT = lerp(900, top, r);
    const g = c.createLinearGradient(0, yT, 0, 900); g.addColorStop(0, '#5FB3A3'); g.addColorStop(1, '#1B4F5C');
    c.fillStyle = g; c.beginPath(); c.moveTo(x - hw, 900);
    c.bezierCurveTo(x - hw * 0.6, 900, x - hw * 0.45, yT, x, yT); c.bezierCurveTo(x + hw * 0.45, yT, x + hw * 0.6, 900, x + hw, 900); c.fill();
    c.strokeStyle = 'rgba(240,245,240,0.85)'; c.lineWidth = 3;
    for (let k = 1; k <= 4; k++) {                          // painted contour lines inside each peak
      const s = 1 - k * 0.18; c.beginPath(); c.moveTo(x - hw * s, 900);
      c.bezierCurveTo(x - hw * s * 0.6, 900, x - hw * s * 0.45, lerp(900, yT, s), x, lerp(900, yT, s));   // smooth rounded top, no notch
      c.bezierCurveTo(x + hw * s * 0.45, lerp(900, yT, s), x + hw * s * 0.6, 900, x + hw * s, 900); c.stroke();
    }
  });
  // waterfalls: they start at the lowest point of the valleys on either side of the central peak
  const peakY = (x, px, top, hw) => {                       // silhouette height of one peak at x (sampled bezier)
    if (x <= px - hw || x >= px + hw) return 900;
    const side = x < px ? -1 : 1, P0 = [px + side * hw, 900], P1 = [px + side * hw * 0.6, 900], P2 = [px + side * hw * 0.45, top], P3 = [px, top];
    let best = 900, bd = 1e9;
    for (let q = 0; q <= 60; q++) { const v = q / 60, m = 1 - v;
      const bx = m*m*m*P0[0] + 3*m*m*v*P1[0] + 3*m*v*v*P2[0] + v*v*v*P3[0], by = m*m*m*P0[1] + 3*m*m*v*P1[1] + 3*m*v*v*P2[1] + v*v*v*P3[1];
      if (Math.abs(bx - x) < bd) { bd = Math.abs(bx - x); best = by; } }
    return best;
  };
  const skyline = x => Math.min(...PEAKS.map(([px, top, hw], i) => peakY(x, px, lerp(900, top, spring((u - 0.1 * i) / 0.7)), hw)));
  [[640, 960], [960, 1280]].forEach(([xa, xb], k) => {
    let vx = xa, vy = 0;
    for (let x = xa + 10; x < xb - 10; x += 4) { const y = skyline(x); if (y > vy) { vy = y; vx = x; } }
    const grow = smooth((u - 0.35) / 0.35);
    if (grow <= 0) return;
    // source: a cleft high in the valley; a rock ledge part-way down splits the fall into two drops
    // the water runs down the rock face of the central peak, just beside the valley (never over the sky gap)
    const dir = k ? 1 : -1, wx = vx - dir * 46, y0 = skyline(wx) + 55, ledge = y0 + 0.42 * (905 - y0), y1 = lerp(y0, 905, grow);
    const fx = y => wx + dir * (y < ledge ? 8 * Math.sin((y - y0) / 35) : 5 * Math.sin((y - ledge) / 50));
    const fw = y => y < ledge ? 6 + 5 * (y - y0) / (ledge - y0) : 10 + 12 * (y - ledge) / (905 - ledge);
    c.fillStyle = '#163E47';                                                    // dark cleft the water springs from
    c.beginPath(); c.ellipse(fx(y0), y0 + 4, 20, 9, 0, 0, TAU); c.fill();
    c.save();
    c.beginPath(); c.moveTo(fx(y0) - fw(y0), y0);
    for (let y = y0; y <= y1; y += 6) c.lineTo(fx(y) - fw(y), y);
    for (let y = y1; y >= y0; y -= 6) c.lineTo(fx(y) + fw(y), y);
    c.closePath();
    const wg = c.createLinearGradient(0, y0, 0, 905); wg.addColorStop(0, '#DCEFF2'); wg.addColorStop(1, '#F7FCFF');
    c.fillStyle = wg; c.fill(); c.strokeStyle = 'rgba(40,90,110,0.55)'; c.lineWidth = 2; c.stroke(); c.clip();
    c.strokeStyle = 'rgba(90,150,175,0.7)'; c.lineWidth = 2; c.setLineDash([26, 16]); c.lineDashOffset = -t * 140;   // water running down
    for (let j = -1; j <= 1; j++) { c.beginPath(); for (let y = y0; y <= y1; y += 6) { const x = fx(y) + j * fw(y) * 0.5; y === y0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
    c.setLineDash([]); c.restore();
    if (y1 > ledge) {
      c.fillStyle = '#1D4F58'; c.beginPath(); c.moveTo(fx(ledge) - 30, ledge + 6); c.quadraticCurveTo(fx(ledge), ledge - 10, fx(ledge) + 30, ledge + 6); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(240,248,250,0.8)'; c.lineWidth = 2; c.stroke();
      c.fillStyle = 'rgba(245,252,255,0.8)';
      for (let j = 0; j < 4; j++) { const ph = (t * 1.1 + j / 4) % 1; c.globalAlpha = (1 - ph) * 0.8; c.beginPath(); c.arc(fx(ledge) + (j - 1.5) * 8, ledge + 4 - ph * 12, 3 + ph * 4, 0, TAU); c.fill(); }
      c.globalAlpha = 1;
    }
    if (grow > 0.95) {                                               // spray where it meets the waves
      c.fillStyle = 'rgba(245,252,255,0.85)';
      for (let j = 0; j < 7; j++) { const ph = (t * 0.9 + j / 7) % 1; c.globalAlpha = (1 - ph) * 0.85;
        c.beginPath(); c.arc(fx(905) + (j - 3) * 9 + dir * ph * 10, 902 - ph * 26, 5 + ph * 7, 0, TAU); c.fill(); }
      c.globalAlpha = 1;
    }
  });
  [[150, 760], [1770, 760]].forEach(([x, y], i) => {          // red pines
    c.strokeStyle = '#9A3A2A'; c.lineWidth = 16; c.beginPath(); c.moveTo(x, 960); c.quadraticCurveTo(x + (i ? -30 : 30), 860, x, y); c.stroke();
    c.fillStyle = '#2E6B4A'; [[0, 0, 70], [-50, 40, 50], [50, 50, 55]].forEach(([dx, dy, r]) => { c.beginPath(); c.ellipse(x + dx, y + dy, r, r * 0.45, 0, 0, TAU); c.fill(); });
  });
  waves(c, t, 880, 1100, '#173B57', '#9FD3D6', 46, 0.9);
}
function waves(c, t, y0, y1, fill, line, r, speed) {
  c.fillStyle = fill; c.fillRect(-200, y0, W + 400, y1 - y0 + 300);
  c.strokeStyle = line; c.lineWidth = 3;
  for (let row = 0, y = y0; y < y1 + 100; row++, y += r * 0.55) {
    const off = ((t * speed * 40 * (row % 2 ? 1 : -0.7)) % (2 * r) + 2 * r) % (2 * r) + (row % 2) * r;
    for (let x = -300 + off; x < W + 300; x += 2 * r) {
      c.fillStyle = fill; c.beginPath(); c.arc(x, y + r, r, Math.PI, TAU); c.fill();
      for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(x, y + r, r - k * 12, Math.PI, TAU); c.stroke(); }
    }
  }
}

// ---------- 3. moon jar before a full moon ----------
function jarPath(c, x, y, s) {
  c.beginPath();
  c.moveTo(x - 70 * s, y - 250 * s);
  c.bezierCurveTo(x - 90 * s, y - 230 * s, x - 260 * s, y - 230 * s, x - 262 * s, y - 60 * s);
  c.bezierCurveTo(x - 262 * s, y + 90 * s, x - 150 * s, y + 160 * s, x - 90 * s, y + 200 * s);
  c.lineTo(x + 90 * s, y + 200 * s);
  c.bezierCurveTo(x + 150 * s, y + 160 * s, x + 262 * s, y + 90 * s, x + 262 * s, y - 60 * s);
  c.bezierCurveTo(x + 260 * s, y - 230 * s, x + 90 * s, y - 230 * s, x + 70 * s, y - 250 * s);
  c.closePath();
}
function sJar(c, u, t) {
  push(c, lerp(1.7, 1.0, ease(u)), 960, lerp(450, 520, ease(u)));
  c.fillStyle = '#0B0A09'; c.fillRect(-200, -200, W + 400, H + 400);
  const m = smooth((u - 0.25) / 0.4);
  glow(c, 960, 430, 620, 'rgba(240,226,180,0.5)', m);
  const mg = c.createRadialGradient(900, 360, 40, 960, 430, 380); mg.addColorStop(0, '#F4ECCB'); mg.addColorStop(1, '#C9BC8E');
  c.globalAlpha = m; c.fillStyle = mg; c.beginPath(); c.arc(960, 430, 380, 0, TAU); c.fill();
  c.fillStyle = 'rgba(150,135,95,0.25)';
  [[820, 330, 60], [1060, 520, 80], [1110, 300, 34], [880, 560, 40]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); });
  c.globalAlpha = 1;
  // jar: ivory body, highlight sliding as if it slowly turns
  const jx = 960, jy = 690;
  c.save(); c.globalAlpha = 0.5; c.fillStyle = '#000'; c.beginPath(); c.ellipse(jx, jy + 205, 220, 26, 0, 0, TAU); c.fill(); c.restore();
  jarPath(c, jx, jy, 1);
  const g = c.createRadialGradient(jx - 90, jy - 120, 20, jx, jy, 300); g.addColorStop(0, '#FBF8F1'); g.addColorStop(0.6, '#E3DDD0'); g.addColorStop(1, '#8F887B');
  c.fillStyle = g; c.fill();
  c.save(); jarPath(c, jx, jy, 1); c.clip();
  const hx = jx - 140 + 60 * Math.sin(t * 0.3);
  const hg = c.createLinearGradient(hx - 40, 0, hx + 40, 0); hg.addColorStop(0, 'rgba(255,255,255,0)'); hg.addColorStop(0.5, 'rgba(255,255,255,0.55)'); hg.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = hg; c.fillRect(hx - 40, jy - 260, 80, 470);
  c.strokeStyle = 'rgba(120,110,95,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(jx - 262, jy - 40); c.quadraticCurveTo(jx, jy - 10, jx + 262, jy - 40); c.stroke();  // join line
  c.restore();
  c.fillStyle = '#2A2622'; c.beginPath(); c.ellipse(jx, jy - 250, 70, 14, 0, 0, TAU); c.fill();      // mouth
  c.strokeStyle = '#F6F2E9'; c.lineWidth = 6; c.stroke();
  dust(c, t, 50, 40, '#F2E7C6', 0.5);
}

// ---------- 4. palace eaves at dusk, lanterns swaying ----------
function eaveY(x) { const s = (x + 200) / (W + 400); return 360 + 260 * Math.pow(Math.sin(s * Math.PI * 0.82), 0.8) - 90 * Math.pow(s, 6); }
function sEaves(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.translate(960, 540); c.rotate(lerp(-0.05, 0.03, ease(u))); c.scale(lerp(1.15, 1.05, u), lerp(1.15, 1.05, u)); c.translate(-960 - lerp(-60, 80, ease(u)), -540);
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#1E2A47'); sky.addColorStop(0.65, '#8F6A5A'); sky.addColorStop(1, '#E3A86C');
  c.fillStyle = sky; c.fillRect(-300, -300, W + 600, H + 600);
  c.fillStyle = 'rgba(255,230,200,0.35)';
  for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse((300 + i * 420 + t * 20) % (W + 400) - 200, 820 + i % 2 * 50, 220, 26, 0, 0, TAU); c.fill(); }
  // roof mass above the curve
  c.fillStyle = '#15171C'; c.beginPath(); c.moveTo(-300, -300);
  for (let x = -300; x <= W + 300; x += 20) c.lineTo(x, eaveY(x)); c.lineTo(W + 300, -300); c.closePath(); c.fill();
  // tile ends along the edge
  for (let x = -280; x <= W + 280; x += 46) { const y = eaveY(x); c.fillStyle = '#23262E'; c.beginPath(); c.arc(x, y - 8, 20, 0, TAU); c.fill(); c.strokeStyle = '#3A3E48'; c.lineWidth = 3; c.stroke(); }
  // dancheong band under the eave
  for (let x = -300; x <= W + 300; x += 12) {
    const y = eaveY(x);
    c.fillStyle = K.jade; c.fillRect(x, y + 12, 13, 26);
    c.fillStyle = (Math.floor(x / 36) % 2) ? K.red : K.blue; c.fillRect(x, y + 38, 13, 12);
  }
  for (let x = -280; x <= W + 280; x += 64) {                // rafter ends
    const y = eaveY(x) + 64; c.fillStyle = K.jade; c.beginPath(); c.arc(x, y, 15, 0, TAU); c.fill();
    c.fillStyle = K.gold; c.beginPath(); c.arc(x, y, 7, 0, TAU); c.fill();
  }
  // lanterns: red top, blue skirt, swinging
  [380, 760, 1140, 1520].forEach((x, i) => {
    const y0 = eaveY(x) + 80, a = 0.09 * Math.sin(t * 1.5 + i), L = 120 + 30 * (i % 2);
    const lx = x + Math.sin(a) * L, ly = y0 + Math.cos(a) * L;
    c.strokeStyle = '#222'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y0); c.lineTo(lx, ly - 40); c.stroke();
    glow(c, lx, ly, 120, 'rgba(255,170,90,0.55)', 0.9);
    c.save(); c.translate(lx, ly); c.rotate(a);
    c.fillStyle = '#C8342B'; c.fillRect(-26, -40, 52, 46); c.fillStyle = '#2A4F8F'; c.fillRect(-26, 6, 52, 34);
    c.fillStyle = K.gold; c.fillRect(-30, -44, 60, 6); c.fillRect(-30, 38, 60, 6); c.restore();
  });
  // vermilion pillar in the foreground
  const pg = c.createLinearGradient(1630, 0, 1790, 0); pg.addColorStop(0, '#5A1A14'); pg.addColorStop(0.4, '#9A3426'); pg.addColorStop(1, '#3A100C');
  c.fillStyle = pg; c.fillRect(1630, 250, 160, 1100);
}

// ---------- 5. dancheong ceiling, looking straight up ----------
function sCeiling(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#0A0806'; c.fillRect(0, 0, W, H);
  c.translate(960, 540); c.rotate(t * 0.04 + ease(u) * 0.25);
  const zoom = Math.pow(1.5, ease(u));
  const COLS = [K.jade, K.red, K.blue, K.gold, '#E9E2CF'];
  for (let ring = 13; ring >= 0; ring--) {
    const s = 60 * Math.pow(1.38, ring) * zoom;
    if (s > 2600 || s < 8) continue;
    c.save(); c.rotate(ring * 0.08);
    c.fillStyle = COLS[ring % 5]; c.fillRect(-s, -s, 2 * s, 2 * s);
    c.fillStyle = COLS[(ring + 2) % 5]; const b = s * 0.9; c.fillRect(-b, -b, 2 * b, 2 * b);
    // lotus medallions on each side of the ring
    c.fillStyle = COLS[(ring + 4) % 5];
    for (let k = 0; k < 4; k++) { c.save(); c.rotate(k * Math.PI / 2); for (let j = -2; j <= 2; j++) { c.beginPath(); c.arc(j * s * 0.36, -s * 0.95, s * 0.06, 0, TAU); c.fill(); } c.restore(); }
    c.restore();
  }
  const r = 70 * zoom, open = smooth((u - 0.05) / 0.8);          // central lotus opening
  for (let k = 0; k < 8; k++) {
    c.save(); c.rotate(k * TAU / 8 - t * 0.06); c.fillStyle = k % 2 ? '#E9A0A0' : '#F3D9D0';
    c.beginPath(); c.ellipse(0, -r * 0.6 * open, r * 0.28, r * 0.6 * open, 0, 0, TAU); c.fill(); c.restore();
  }
  glow(c, 0, 0, r * 1.6, 'rgba(255,220,160,0.8)', 0.8); c.fillStyle = K.goldL; c.beginPath(); c.arc(0, 0, r * 0.22, 0, TAU); c.fill();
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(960, 540, 300, 960, 540, 1100); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.75)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- 6. temple bell over still water ----------
function sBell(c, u, t) {
  const lastHit = BELL_HITS.filter(h => t >= h).pop();
  const hit = lastHit === undefined ? -1 : t - lastHit, shake = hit > 0 ? 3 * Math.exp(-hit * 2) * Math.sin(hit * 30) : 0;
  push(c, lerp(1.0, 1.06, ease(u)), 960, 520);
  c.fillStyle = '#050608'; c.fillRect(-200, -200, W + 400, H + 400);
  // water with expanding ripples
  const wg = c.createLinearGradient(0, 760, 0, H); wg.addColorStop(0, '#11161E'); wg.addColorStop(1, '#050608');
  c.fillStyle = wg; c.fillRect(-200, 760, W + 400, 600);
  for (const h of BELL_HITS) for (let k = 0; k < 6; k++) {
    const p = t - h - k * BEAT; if (p <= 0) continue;
    const r = 80 + p * 300;
    c.globalAlpha = clamp(1 - p / 3.2, 0, 1) * 0.8; c.strokeStyle = '#D8E6F0'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(960, 860, r, r * 0.12, 0, 0, TAU); c.stroke();
  }
  c.globalAlpha = 1;
  // light flash and horizontal streak at the strike
  const fl = hit > 0 ? Math.exp(-hit * 1.4) : 0;
  glow(c, 960, 560, 700, 'rgba(255,240,210,0.9)', fl * 0.9);
  c.globalAlpha = fl * 0.8; c.fillStyle = '#FFF6E2'; c.fillRect(-200, 552, W + 400, 12 + 30 * fl); c.globalAlpha = 1;
  glow(c, 960, 860, 300, 'rgba(220,235,255,0.5)', 0.5 + 0.5 * fl);
  // the bell
  c.save(); c.translate(960 + shake, 0);
  c.strokeStyle = '#4A4030'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -200); c.lineTo(0, 150); c.stroke();
  c.strokeStyle = '#6B5A3A'; c.lineWidth = 18; c.beginPath(); c.arc(0, 170, 40, Math.PI, TAU); c.stroke();   // dragon loop
  const bg = c.createLinearGradient(-200, 0, 200, 0); bg.addColorStop(0, '#2A2418'); bg.addColorStop(0.35, '#8A7448'); bg.addColorStop(0.55, '#B59A62'); bg.addColorStop(1, '#231E14');
  c.fillStyle = bg; c.beginPath(); c.moveTo(-150, 190); c.bezierCurveTo(-160, 330, -175, 560, -205, 700); c.lineTo(205, 700); c.bezierCurveTo(175, 560, 160, 330, 150, 190); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(30,24,14,0.8)'; c.lineWidth = 5;
  [[230, 152], [660, 196]].forEach(([y, hw]) => { c.beginPath(); c.moveTo(-hw, y); c.lineTo(hw, y); c.stroke(); c.beginPath(); c.moveTo(-hw - 4, y + 18); c.lineTo(hw + 4, y + 18); c.stroke(); });
  c.fillStyle = '#C6AA6C';
  [-1, 1].forEach(sd => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(sd * (96 + i * 18), 278 + j * 30, 6, 0, TAU); c.fill(); } });   // lotus bosses
  c.strokeStyle = '#D6BC80'; c.lineWidth = 3; c.beginPath(); c.arc(0, 520, 34, 0, TAU); c.stroke();                                // striking seat
  c.restore();
  dust(c, t, 40, 70, '#E7DDC4', 0.4 + fl * 0.5);
}

// ---------- 7. waves, clouds and a crane ----------
function sWaves(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.translate(960, 540); c.rotate(lerp(0.04, -0.04, u)); c.translate(-960, -540 + lerp(-40, 30, ease(u)));
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#060B1E'); sky.addColorStop(1, '#16264A');
  c.fillStyle = sky; c.fillRect(-300, -300, W + 600, H + 600);
  glow(c, 1500, 220, 200, 'rgba(230,235,255,0.6)', 0.8); c.fillStyle = '#EEF1FA'; c.beginPath(); c.arc(1500, 220, 58, 0, TAU); c.fill();
  // cloud scrolls (unmun)
  for (let i = 0; i < 6; i++) {
    const x = ((i * 380 + t * 30 * (1 + i % 2)) % (W + 600)) - 300, y = 180 + (i % 3) * 120;
    c.strokeStyle = i % 2 ? '#A9BCE3' : '#E7ECF7'; c.lineWidth = 8; c.lineCap = 'round';
    for (let s = -1; s <= 1; s += 2) {
      c.beginPath();
      for (let q = 0; q <= 40; q++) { const a = q / 40 * TAU * 1.3, r = 50 * (1 - q / 50); c.lineTo(x + s * 60 + s * r * Math.cos(a), y + r * Math.sin(a) * s); }
      c.stroke();
    }
    c.beginPath(); c.moveTo(x - 160, y + 50); c.quadraticCurveTo(x, y + 80, x + 160, y + 50); c.stroke();
  }
  // crane crossing, wings beating
  const cx = lerp(-200, 2100, u), cy = 430 - 60 * Math.sin(u * Math.PI), f = Math.sin(t * 7);
  c.save(); c.translate(cx, cy); c.scale(1.7, 1.7); c.fillStyle = '#F4F4F2'; c.strokeStyle = '#F4F4F2'; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, 0, 48, 13, -0.08, 0, TAU); c.fill();
  c.lineWidth = 6; c.beginPath(); c.moveTo(42, -4); c.quadraticCurveTo(74, -10, 98, -6); c.stroke();
  c.fillStyle = '#C9B27A'; c.beginPath(); c.moveTo(102, -10); c.lineTo(132, -6); c.lineTo(102, -3); c.closePath(); c.fill();   // beak
  c.fillStyle = '#111111'; c.beginPath(); c.arc(98, -8, 6, 0, TAU); c.fill();   // head
  c.fillStyle = '#F4F4F2'; c.beginPath(); c.moveTo(-10, -6); c.quadraticCurveTo(-30, -60 - 60 * f, -70, -40 - 80 * f); c.lineTo(20, -4); c.fill();
  c.fillStyle = '#111'; c.beginPath(); c.moveTo(-60, -36 - 78 * f); c.lineTo(-70, -40 - 80 * f); c.lineTo(-40, -24 - 50 * f); c.fill();
  c.strokeStyle = '#DDD'; c.lineWidth = 3; c.beginPath(); c.moveTo(-44, 4); c.lineTo(-110, 14); c.stroke();
  c.restore();
  waves(c, t, 690, 1000, '#0F2A4A', '#CFE6F0', 54, 1.3);
}

// ---------- 8. title formed from gold particles ----------
let PTS = null;
function titlePoints() {
  const oc = mk(), o = oc.getContext('2d');
  o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
  o.font = '900 190px "Noto Serif CJK KR", serif'; o.fillText((typeof TITLE_KO !== 'undefined' ? TITLE_KO : '한국의 美'), 960, 470);
  const d = o.getImageData(0, 0, W, H).data, pts = [];
  for (let y = 0; y < H; y += 7) for (let x = 0; x < W; x += 7) if (d[(y * W + x) * 4] > 128) pts.push([x, y]);
  return pts;
}
function sTitle(c, u, t, t0) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#050505'; c.fillRect(0, 0, W, H);
  if (!PTS) PTS = titlePoints();
  const lt = t - t0;
  glow(c, 960, 480, 700, 'rgba(217,164,65,0.35)', smooth(lt / 2));
  c.fillStyle = K.goldL;
  const gone = 1 - smooth((lt - 3.0) / 1.4);               // particles melt into the solid gold letters
  if (gone > 0) PTS.forEach(([x, y], i) => {
    const d = 0.2 + rnd(i) * 1.4, p = outExp((lt - d) / 2.6);
    const sx = 960 + (rnd(i + 3) - 0.5) * 2600, sy = 540 + (rnd(i + 7) - 0.5) * 1600;
    const px = lerp(sx, x, p) + (1 - p) * 30 * Math.sin(lt * 1.5 + i), py = lerp(sy, y, p);
    c.globalAlpha = (0.25 + 0.75 * p) * gone; c.beginPath(); c.arc(px, py, 2.6 + 1.2 * (1 - p), 0, TAU); c.fill();
  });
  c.globalAlpha = 1;
  const fill = smooth((lt - 3.0) / 1.2);
  if (fill > 0) {
    c.globalAlpha = fill; c.fillStyle = K.gold; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '900 190px "Noto Serif CJK KR", serif'; c.fillText((typeof TITLE_KO !== 'undefined' ? TITLE_KO : '한국의 美'), 960, 470);
    c.globalAlpha = 1;
  }
  // a ripple of light around the title at the bell strike
  const bh = t - TITLE_BELL;
  if (bh > 0 && bh < 4) {
    for (let k = 0; k < 3; k++) {
      const p = bh - k * 0.45; if (p <= 0) continue;
      c.globalAlpha = clamp(1 - p / 3, 0, 1) * 0.5; c.strokeStyle = K.goldL; c.lineWidth = 2;
      c.beginPath(); c.ellipse(960, 470, 320 + p * 260, 110 + p * 90, 0, 0, TAU); c.stroke();
    }
    glow(c, 960, 470, 520, 'rgba(255,225,150,0.6)', Math.exp(-bh * 1.5) * 0.7); c.globalAlpha = 1;
  }
  const en = smooth((lt - 3.6) / 1.2);
  if (en > 0) {
    c.globalAlpha = en; c.fillStyle = '#EDE3CC'; c.font = '500 40px "Noto Serif CJK KR", serif';
    c.letterSpacing = `${lerp(30, 16, en)}px`; c.fillText((typeof TITLE_EN !== 'undefined' ? TITLE_EN : 'THE BEAUTY OF KOREA'), 960, 640); c.letterSpacing = '0px';
    c.strokeStyle = K.gold; c.lineWidth = 2; c.beginPath(); c.moveTo(960 - 260 * en, 700); c.lineTo(960 + 260 * en, 700); c.stroke();
    c.globalAlpha = 1;
  }
  dust(c, t, 70, 90, '#F3D98B', 0.5);
}

const SCENES = [sHall, sIrwo, sRidge, sJar, sLotusCrown, sDragonSilk, sMandala, sCenser, sEaves, sTiles, sCeiling, sCorridor, sBell, sPearl, sWhiteDragon, sWaves, sSansu, sSunPeaks, sTitle];

function drawScene(i, t, target) {
  const c = target.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H);
  const a = CUTS[i], b = CUTS[i + 1];
  SCENES[i](c, clamp((t - a) / (b - a), -0.2, 1.2), t, a);
}

function subtitles(t) {
  const s = SUBS.find(q => t >= q[0] - 0.15 && t <= q[1] + 0.2);
  if (!s) return;
  const a = Math.min(smooth((t - s[0] + 0.15) / 0.25), 1 - smooth((t - s[1]) / 0.2));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const band = ctx.createLinearGradient(0, 860, 0, H); band.addColorStop(0, 'rgba(0,0,0,0)'); band.addColorStop(0.55, 'rgba(0,0,0,0.55)'); band.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.globalAlpha = a; ctx.fillStyle = band; ctx.fillRect(0, 860, W, H - 860); ctx.globalAlpha = 1;
  ctx.font = '500 44px "Noto Sans CJK KR", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.letterSpacing = '2px';
  ctx.globalAlpha = a * 0.7; ctx.fillStyle = '#000'; ctx.fillText(s[2], W / 2 + 2, 972 + 3);
  ctx.globalAlpha = a; ctx.fillStyle = '#F5F1E8'; ctx.fillText(s[2], W / 2, 972 + 8 * (1 - a));
  ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
}

function seek(t) {
  t = clamp(t, 0, DUR);
  let i = 0; while (i < CUTS.length - 2 && t >= CUTS[i + 1]) i++;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  // zoom-through transitions: outgoing scene rushes toward camera and fades, incoming settles in
  const prev = i > 0 && t < CUTS[i] + XF / 2 ? i - 1 : -1;
  const next = i < SCENES.length - 1 && t > CUTS[i + 1] - XF / 2 ? i + 1 : -1;
  const comp = (k, scale, alpha) => {
    drawScene(k, t, OFF[0]);
    ctx.setTransform(scale, 0, 0, scale, W / 2 * (1 - scale), H / 2 * (1 - scale));
    ctx.globalAlpha = alpha; ctx.drawImage(OFF[0], 0, 0); ctx.globalAlpha = 1;
  };
  if (prev >= 0) {
    const m = smooth((t - (CUTS[i] - XF / 2)) / XF);
    comp(prev, 1 + 0.06 * m, 1);
    comp(i, lerp(0.96, 1, m), m);
  } else if (next >= 0) {
    const m = smooth((t - (CUTS[i + 1] - XF / 2)) / XF);
    comp(i, 1 + 0.06 * m, 1);
    comp(next, lerp(0.96, 1, m), m);
  } else comp(i, 1, 1);
  // flash on every cut
  const near = Math.min(...CUTS.slice(1, -1).map(c => Math.abs(t - c)));
  const fl = Math.max(0, 1 - near / 0.5);
  if (fl > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.12 * fl; ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  // fade in / out
  const f = 1 - smooth(t / 0.6);   // fade in only: the title stays on screen to the very end
  if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = f; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  subtitles(t);
}
window.seek = seek;
