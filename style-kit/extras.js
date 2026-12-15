// Additional scenes for the 100 s cut. Same helpers and palette as scene.js.

// shared: a crane in flight (x, y = body centre; f = wingbeat -1..1)
function crane(c, x, y, s, f, dir) {
  // dir -1 = flying left, head first
  c.save(); c.translate(x, y); c.scale(s * (dir || 1), s); c.fillStyle = '#F4F4F2'; c.strokeStyle = '#F4F4F2'; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, 0, 48, 13, -0.08, 0, TAU); c.fill();
  c.lineWidth = 6; c.beginPath(); c.moveTo(42, -4); c.quadraticCurveTo(74, -10, 98, -6); c.stroke();
  c.fillStyle = '#C9B27A'; c.beginPath(); c.moveTo(102, -10); c.lineTo(132, -6); c.lineTo(102, -3); c.closePath(); c.fill();   // beak
  c.fillStyle = '#111111'; c.beginPath(); c.arc(98, -8, 6, 0, TAU); c.fill();   // head
  c.fillStyle = '#F4F4F2'; c.beginPath(); c.moveTo(-10, -6); c.quadraticCurveTo(-30, -60 - 60 * f, -70, -40 - 80 * f); c.lineTo(20, -4); c.fill();
  c.fillStyle = '#111'; c.beginPath(); c.moveTo(-60, -36 - 78 * f); c.lineTo(-70, -40 - 80 * f); c.lineTo(-40, -24 - 50 * f); c.fill();
  c.strokeStyle = '#DDD'; c.lineWidth = 3; c.beginPath(); c.moveTo(-44, 4); c.lineTo(-110, 14); c.stroke();
  c.restore();
}

// shared: a sinuous dragon. P(s) gives the spine point for s in 0 (tail) .. 1 (head).
function dragon(c, P, R, col, t, reveal) {
  const tt = t * (col.tempo || 1);   // col.tempo < 1 = slower, more stately limbs, whiskers and mane
  const N = col.n || 90, pts = [];
  for (let i = 0; i <= N; i++) pts.push(P(i / N));
  const lim = Math.floor(N * clamp(reveal, 0, 1));
  // four legs with three-clawed feet
  if (reveal > 0.5) [0.3, 0.42, 0.7, 0.8].forEach((ls, j) => {
    const i = Math.round(ls * N), [x, y] = pts[i], [px, py] = pts[i - 1];
    const a = Math.atan2(y - py, x - px), side = j % 2 ? 1 : -1, n = a + side * Math.PI / 2;
    const sw = 0.25 * Math.sin(tt * 2 + j), L = R * 1.6;
    const kx = x + Math.cos(n + sw) * L * 0.6 - Math.cos(a) * L * 0.3, ky = y + Math.sin(n + sw) * L * 0.6 - Math.sin(a) * L * 0.3;
    const fx = kx + Math.cos(n + 0.6 * side + sw) * L * 0.6, fy = ky + Math.sin(n + 0.6 * side + sw) * L * 0.6;
    c.strokeStyle = col.body; c.lineCap = 'round'; c.lineWidth = R * 0.55;
    c.beginPath(); c.moveTo(x, y); c.lineTo(kx, ky); c.lineTo(fx, fy); c.stroke();
    c.strokeStyle = col.fin; c.lineWidth = R * 0.14;
    for (let q = -1; q <= 1; q++) { const ca = Math.atan2(fy - ky, fx - kx) + q * 0.6; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + Math.cos(ca) * R * 0.55, fy + Math.sin(ca) * R * 0.55); c.stroke(); }
  });
  const rad = s => R * (0.06 + 0.94 * smooth(s / 0.45)) * (1 - 0.15 * smooth((s - 0.9) / 0.1));
  for (let i = Math.max(0, N - lim); i <= N; i++) {            // pass 1: continuous tapering body
    const [x, y] = pts[i], r = rad(i / N);
    c.fillStyle = col.body; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    if (i > 0) { const [px0, py0] = pts[i - 1]; c.strokeStyle = col.body; c.lineCap = 'round'; c.lineWidth = 2 * r; c.beginPath(); c.moveTo(px0, py0); c.lineTo(x, y); c.stroke(); }
  }
  for (let i = Math.max(0, N - lim); i <= N; i++) {            // pass 2: scales and spines on top
    const s = i / N, [x, y] = pts[i];
    const r = rad(s);
    if (i % 2 === 0) {                                         // scales
      const [px, py] = pts[Math.max(0, i - 1)], a = Math.atan2(y - py, x - px);
      c.strokeStyle = col.scale; c.lineWidth = 2;
      c.beginPath(); c.arc(x, y, r * 0.72, a + 0.6, a + Math.PI - 0.6); c.stroke();
    }
    if (i % 9 === 0 && i > 8 && i < N - 6) {                   // dorsal spines
      const [px, py] = pts[i - 1], a = Math.atan2(y - py, x - px) - Math.PI / 2;
      c.fillStyle = col.fin; c.beginPath();
      c.moveTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8);
      c.lineTo(x + Math.cos(a) * r * 1.7 + Math.cos(a + 1.57) * 6, y + Math.sin(a) * r * 1.7 + Math.sin(a + 1.57) * 6);
      c.lineTo(x + Math.cos(a + 0.4) * r * 0.8, y + Math.sin(a + 0.4) * r * 0.8); c.fill();
    }
  }
  if (reveal < 0.97) return;
  // head
  const [hx, hy] = pts[N], [qx, qy] = pts[N - 3], a = Math.atan2(hy - qy, hx - qx);
  c.save(); c.translate(hx, hy); c.rotate(a);
  c.scale(1.5, 1.5);
  c.fillStyle = col.fin;                                                   // flame mane behind the head
  for (let k = 0; k < 7; k++) { const a2 = Math.PI * 0.55 + k * 0.17, L2 = R * (1.4 + 0.25 * Math.sin(tt * 3 + k));
    c.beginPath(); c.moveTo(-R * 0.2, 0); c.lineTo(-R * 0.2 + Math.cos(a2) * L2 * 0.6 - R * 0.6, Math.sin(a2 - 1.6) * L2); c.lineTo(-R * 0.2, R * 0.25); c.fill(); }
  c.fillStyle = col.body; c.beginPath();
  c.moveTo(-R * 0.4, -R * 0.7); c.quadraticCurveTo(R * 0.6, -R * 0.95, R * 1.3, -R * 0.45);       // brow and snout
  c.quadraticCurveTo(R * 2.1, -R * 0.35, R * 2.1, -R * 0.05); c.lineTo(R * 0.9, R * 0.05);
  c.lineTo(R * 1.9, R * 0.5); c.quadraticCurveTo(R * 1.0, R * 0.85, -R * 0.4, R * 0.6); c.closePath(); c.fill();   // open lower jaw
  c.strokeStyle = col.scale; c.lineWidth = 2.5; c.stroke();
  c.fillStyle = '#FFFFFF'; for (let q = 0; q < 4; q++) { c.beginPath(); c.moveTo(R * (1.0 + q * 0.25), R * 0.03); c.lineTo(R * (1.1 + q * 0.25), R * 0.2); c.lineTo(R * (1.2 + q * 0.25), R * 0.05); c.fill(); }
  c.strokeStyle = col.fin; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-R * 0.2, -R * 0.6); c.quadraticCurveTo(-R * 1.2, -R * 1.6, -R * 2.0, -R * 1.4); c.stroke();     // horns
  c.beginPath(); c.moveTo(0, -R * 0.4); c.quadraticCurveTo(-R * 0.8, -R * 1.9, -R * 1.5, -R * 2.1); c.stroke();
  c.lineWidth = 3; const w = Math.sin(tt * 2.4);
  c.beginPath(); c.moveTo(R * 1.8, R * 0.2); c.bezierCurveTo(R * 2.6, R * (0.8 + 0.3 * w), R * 2.4, R * (1.8 + 0.4 * w), R * 3.4, R * (2.2 + 0.5 * w)); c.stroke();  // whiskers
  c.beginPath(); c.moveTo(R * 1.8, -R * 0.2); c.bezierCurveTo(R * 2.6, -R * (0.8 - 0.3 * w), R * 2.6, -R * (1.6 - 0.4 * w), R * 3.5, -R * (1.6 - 0.5 * w)); c.stroke();
  c.fillStyle = col.eye; c.beginPath(); c.arc(R * 0.9, -R * 0.28, R * 0.18, 0, TAU); c.fill();
  c.fillStyle = col.fin;
  for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(-R * 0.1, -R * 0.3 + k * R * 0.15); c.lineTo(-R * (1.3 + 0.2 * Math.sin(tt * 3 + k)), -R * 0.5 + k * R * 0.35); c.lineTo(-R * 0.1, k * R * 0.15); c.fill(); }   // mane
  if (col.pearl) {                                           // yeouiju held in the mouth
    const px = R * 1.85, py = R * 0.3, pr = R * 0.62, hr = pr * (5 + 0.4 * Math.sin(t * 1.4)), g = c.createRadialGradient(px, py, 0, px, py, hr);
    g.addColorStop(0, 'rgba(255,244,205,0.9)'); g.addColorStop(0.3, 'rgba(255,220,140,0.4)'); g.addColorStop(1, 'rgba(255,210,120,0)');
    c.fillStyle = g; c.fillRect(px - hr, py - hr, hr * 2, hr * 2);
    const g2 = c.createRadialGradient(px - pr * 0.3, py - pr * 0.3, 1, px, py, pr);
    g2.addColorStop(0, '#FFFFFF'); g2.addColorStop(1, col.pearl);
    c.fillStyle = g2; c.beginPath(); c.arc(px, py, pr, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(px, py, pr * 0.6, tt * 0.8, tt * 0.8 + 3.6); c.stroke();
  }
  c.restore();
}

// shared: a sculpted golden dragon with a 3D look (after the user's reference clip).
// pts = spine from the base (0) to the head (last). Rf(s) = radius. Back and crest on the +normal side, belly band on the other.
function dragon3d(c, pts, Rf, col, t) {
  // col.side = -1 puts the crest on the other side of the spine (the outside of a left-turning arc)
  const sd = col.side || 1;
  const hx2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lerpCol = (a, b, m) => { const A = hx2(a), B = hx2(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(m, 0, 1))).join(',') + ')'; };
  const N = pts.length - 1, fr = [];
  for (let i = 0; i <= N; i++) {
    const [x0, y0] = pts[Math.max(0, i - 1)], [x1, y1] = pts[Math.min(N, i + 1)];
    const a = Math.atan2(y1 - y0, x1 - x0);
    fr.push({ x: pts[i][0], y: pts[i][1], a, nx: sd * Math.cos(a - Math.PI / 2), ny: sd * Math.sin(a - Math.PI / 2), r: Rf(i / N) });
  }
  const vis = f => f.y - f.r * 2 < H + 40;
  const off = (f, o) => [f.x + f.nx * f.r * o, f.y + f.ny * f.r * o];
  // dorsal crest: dense saw-tooth plates along the back, swept towards the tail
  for (let i = 2; i < N - 3; i += 2) {
    const f = fr[i]; if (!vis(f)) continue;
    const L = f.r * (0.55 + 0.08 * Math.sin(t * 3 + i * 0.7)), tx = Math.cos(f.a), ty = Math.sin(f.a), w = f.r * 0.22;
    const [bx, by] = off(f, 0.86);
    c.fillStyle = col.crest; c.strokeStyle = col.crestEdge; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(bx + tx * w, by + ty * w);
    c.lineTo(bx + f.nx * L - tx * L * 0.45, by + f.ny * L - ty * L * 0.45);
    c.lineTo(bx - tx * w * 1.4, by - ty * w * 1.4); c.closePath(); c.fill(); c.stroke();
  }
  // tube body: layered strokes give a rounded, lit-from-the-back look
  const layer = (o, w, colr, alpha) => {
    c.strokeStyle = colr; c.globalAlpha = alpha; c.lineCap = 'round';
    for (let i = 0; i < N; i++) {
      const f = fr[i], g = fr[i + 1]; if (!vis(f)) continue;
      c.lineWidth = 2 * f.r * w; const [ax, ay] = off(f, o), [bx2, by2] = off(g, o);
      c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx2, by2); c.stroke();
    }
    c.globalAlpha = 1;
  };
  layer(0, 1, col.dark, 1);
  layer(0.1, 0.84, col.body, 1);
  layer(0.32, 0.42, col.light, 0.9);
  // diamond scale lattice wrapped round the tube
  for (let i = 1, j = 0; i < N - 1; i += 2, j++) {
    const f = fr[i]; if (!vis(f)) continue;
    const step = Math.hypot(fr[i + 1].x - fr[i - 1].x, fr[i + 1].y - fr[i - 1].y) * 0.55, tx = Math.cos(f.a), ty = Math.sin(f.a);
    for (let k = -4; k <= 4; k++) {
      const ph = (k + (j % 2) * 0.5) * 0.3; if (ph < -1.05 || ph > 1.2) continue;
      const v = Math.sin(ph), cw = f.r * 0.15 * Math.cos(ph), [px, py] = off(f, v), lit = 0.5 + 0.5 * v;
      c.fillStyle = lerpCol(col.cellDark, col.cellLight, lit); c.strokeStyle = lerpCol(col.dark, col.light, lit); c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(px + tx * step, py + ty * step); c.lineTo(px + f.nx * cw, py + f.ny * cw);
      c.lineTo(px - tx * step, py - ty * step); c.lineTo(px - f.nx * cw, py - f.ny * cw); c.closePath(); c.fill(); c.stroke();
    }
  }
  // pale belly band down the underside, and a soft sheen on the back
  layer(-0.5, 0.13, col.belly, 0.85);
  layer(0.55, 0.1, '#FFF8E0', 0.45);
  // head
  const f = fr[N], S = f.r * 1.6, w = Math.sin(t * 2.2);
  c.save(); c.translate(f.x, f.y); c.rotate(f.a); c.scale(1, sd);
  // mane: a fan of pointed blades behind the skull
  for (let k = 0; k < 11; k++) {
    const an = -Math.PI * 0.98 + k * 0.17 + 0.05 * Math.sin(t * 3 + k), Lb = S * (1.5 + 0.35 * ((k * 7) % 3) / 2 + 0.1 * Math.sin(t * 4 + k));
    const bx = -S * 0.35, by = -S * 0.1;
    c.fillStyle = k % 2 ? col.crest : col.light; c.strokeStyle = col.crestEdge; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(bx + Math.cos(an + 1.5) * S * 0.2, by + Math.sin(an + 1.5) * S * 0.2);
    c.lineTo(bx + Math.cos(an) * Lb, by + Math.sin(an) * Lb);
    c.lineTo(bx + Math.cos(an - 1.5) * S * 0.2, by + Math.sin(an - 1.5) * S * 0.2); c.closePath(); c.fill(); c.stroke();
  }
  for (let k = 0; k < 4; k++) {
    const an = Math.PI * 0.62 + k * 0.16, Lb = S * (0.9 + 0.1 * Math.sin(t * 3 + k));
    c.fillStyle = col.crest; c.beginPath(); c.moveTo(-S * 0.1, S * 0.3);
    c.lineTo(-S * 0.1 + Math.cos(an) * Lb, S * 0.3 + Math.sin(an) * Lb); c.lineTo(S * 0.15, S * 0.45); c.closePath(); c.fill();
  }
  // horns
  c.strokeStyle = col.horn; c.lineCap = 'round';
  [[0.1, -0.55, -1.7, -1.75, 0.2], [0.35, -0.5, -1.25, -2.0, 0.16]].forEach(([x0, y0, x1, y1, lw]) => {
    c.lineWidth = S * lw; c.beginPath(); c.moveTo(S * x0, S * y0); c.quadraticCurveTo(S * (x0 - 0.5), S * (y1 * 0.6), S * x1, S * y1); c.stroke();
  });
  // skull and open jaws
  const hg = c.createLinearGradient(0, -S, 0, S * 0.7); hg.addColorStop(0, col.light); hg.addColorStop(0.55, col.body); hg.addColorStop(1, col.dark);
  c.fillStyle = hg; c.strokeStyle = col.crestEdge; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-S * 0.5, -S * 0.55);
  c.quadraticCurveTo(S * 0.3, -S * 0.95, S * 0.95, -S * 0.7);
  c.quadraticCurveTo(S * 1.5, -S * 0.6, S * 1.95, -S * 0.5);
  c.quadraticCurveTo(S * 2.25, -S * 0.42, S * 2.15, -S * 0.12);
  c.lineTo(S * 0.85, S * 0.08);
  c.lineTo(S * 1.85, S * 0.38); c.quadraticCurveTo(S * 1.9, S * 0.6, S * 1.6, S * 0.62);
  c.quadraticCurveTo(S * 0.6, S * 0.75, -S * 0.5, S * 0.5); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#FFFFFF';
  for (let q = 0; q < 5; q++) { c.beginPath(); c.moveTo(S * (1.0 + q * 0.22), S * 0.0); c.lineTo(S * (1.08 + q * 0.22), S * 0.2); c.lineTo(S * (1.16 + q * 0.22), S * 0.02); c.fill(); }
  // brow ridge, nostril, eye
  c.strokeStyle = col.light; c.lineWidth = S * 0.12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(S * 0.35, -S * 0.72); c.quadraticCurveTo(S * 0.85, -S * 0.95, S * 1.2, -S * 0.62); c.stroke();
  c.strokeStyle = col.dark; c.lineWidth = S * 0.06; c.beginPath(); c.arc(S * 1.95, -S * 0.36, S * 0.1, 0, Math.PI * 1.4); c.stroke();
  c.fillStyle = col.eye; c.beginPath(); c.ellipse(S * 0.85, -S * 0.42, S * 0.16, S * 0.11, 0, 0, TAU); c.fill();
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(S * 0.89, -S * 0.46, S * 0.04, 0, TAU); c.fill();
  // long whiskers and a beard
  c.strokeStyle = col.horn; c.lineWidth = S * 0.05;
  c.beginPath(); c.moveTo(S * 2.0, -S * 0.25); c.bezierCurveTo(S * 1.8, S * (0.9 + 0.3 * w), S * 0.4, S * (1.6 + 0.4 * w), -S * 0.6, S * (2.4 + 0.5 * w)); c.stroke();
  c.beginPath(); c.moveTo(S * 1.95, -S * 0.15); c.bezierCurveTo(S * 2.6, S * (0.6 - 0.3 * w), S * 2.3, S * (1.6 - 0.3 * w), S * 2.9, S * (2.2 - 0.4 * w)); c.stroke();
  c.lineWidth = S * 0.035;
  for (let q = 0; q < 4; q++) { c.beginPath(); c.moveTo(S * (0.6 + q * 0.2), S * 0.62); c.quadraticCurveTo(S * (0.5 + q * 0.2), S * (1.0 + 0.1 * w), S * (0.3 + q * 0.2), S * (1.25 + 0.1 * q)); c.stroke(); }
  c.restore();
  return { x: f.x, y: f.y, a: f.a, S };
}

// 3. roof ridge with guardian figures against the moon
function sRidge(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.translate(-lerp(0, 160, ease(u)), lerp(20, 0, ease(u)));
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#2C2618'); sky.addColorStop(1, '#6E5B36');
  c.fillStyle = sky; c.fillRect(-200, -200, W + 600, H + 400);
  glow(c, 1150, 470, 760, 'rgba(255,236,170,0.55)', 0.9);
  const mg = c.createRadialGradient(1080, 400, 60, 1150, 470, 430); mg.addColorStop(0, '#FBF1C8'); mg.addColorStop(1, '#D9C690');
  c.fillStyle = mg; c.beginPath(); c.arc(1150, 470, 430, 0, TAU); c.fill();
  c.fillStyle = 'rgba(160,140,90,0.22)'; [[1000, 360, 70], [1280, 560, 90], [1230, 330, 40]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); });
  // ridge: rising curve with tile ribs
  const ry = x => 980 - 0.22 * x - 40 * Math.sin(x / 700);
  c.fillStyle = '#16130D'; c.beginPath(); c.moveTo(-200, H + 200);
  for (let x = -200; x <= W + 400; x += 20) c.lineTo(x, ry(x)); c.lineTo(W + 400, H + 200); c.closePath(); c.fill();
  c.strokeStyle = '#2B2418'; c.lineWidth = 4;
  for (let x = -180; x <= W + 400; x += 34) { c.beginPath(); c.moveTo(x, ry(x) + 6); c.lineTo(x - 60, ry(x) + 160); c.stroke(); }
  c.fillStyle = '#211B12'; c.beginPath(); for (let x = -200; x <= W + 400; x += 20) c.lineTo(x, ry(x) - 18); for (let x = W + 400; x >= -200; x -= 20) c.lineTo(x, ry(x)); c.fill();
  // five japsang figures in a row, the lead one silhouetted on the moon
  [[860, 1.25], [740, 1.0], [640, 0.92], [550, 0.85], [470, 0.8]].forEach(([x, s], i) => {
    const y = ry(x) - 18, b = spring((u - 0.08 * i) / 0.5);
    c.save(); c.translate(x, y); c.scale(s * b, s * b); c.fillStyle = '#0E0B07';
    c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(-30, -50, -10, -70); c.lineTo(14, -70); c.quadraticCurveTo(30, -40, 26, 0); c.closePath(); c.fill();
    c.beginPath(); c.arc(2, -86, 20, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(2, -102, 30, 6, 0, 0, TAU); c.fill(); c.fillRect(-10, -122, 24, 20);
    c.strokeStyle = 'rgba(255,240,190,0.8)'; c.lineWidth = 2; c.beginPath(); c.arc(2, -86, 20, -2.2, -0.4); c.stroke();
    c.restore();
  });
  dust(c, t, 40, 120, '#FFF1C4', 0.45);
}

// 5. blue lotus crown with orbiting gold beads
function sLotusCrown(c, u, t) {
  push(c, lerp(1.45, 1.6, ease(u)), 960, 600);
  const bg = c.createRadialGradient(960, 560, 80, 960, 560, 1100); bg.addColorStop(0, '#0C2A66'); bg.addColorStop(1, '#030A1E');
  c.fillStyle = bg; c.fillRect(-200, -200, W + 400, H + 400);
  const open = smooth((u - 0.05) / 0.7), BL = ['#123A86', '#1E56B8', '#3B7BE0', '#6FA6F2', '#A9CCFF'];
  for (let layer = 0; layer < 5; layer++) {
    const n = 7 + layer, len = (300 - layer * 42) * (0.4 + 0.6 * open), sp = (1.15 - layer * 0.13) * open + 0.25;
    for (let k = 0; k < n; k++) {
      const a = -Math.PI / 2 + (k - (n - 1) / 2) * sp * 0.32 + 0.03 * Math.sin(t * 0.8 + k);
      c.save(); c.translate(960, 760); c.rotate(a + Math.PI / 2); c.scale(1, 0.85);
      const g = c.createLinearGradient(0, 0, 0, -len); g.addColorStop(0, BL[layer]); g.addColorStop(1, BL[Math.min(4, layer + 1)]);
      c.fillStyle = g; c.beginPath(); c.moveTo(0, 0);
      c.bezierCurveTo(-len * 0.34, -len * 0.35, -len * 0.2, -len * 0.9, 0, -len); c.bezierCurveTo(len * 0.2, -len * 0.9, len * 0.34, -len * 0.35, 0, 0); c.fill();
      c.strokeStyle = 'rgba(220,235,255,0.5)'; c.lineWidth = 2; c.stroke(); c.restore();
    }
  }
  glow(c, 960, 560, 160, 'rgba(255,220,140,0.9)', open);
  c.fillStyle = K.goldL; c.beginPath(); c.arc(960, 560, 26 * open, 0, TAU); c.fill();
  // orbit rings of gold beads
  [[360, 90, 0.25], [470, 120, -0.18], [560, 140, 0.12]].forEach(([rx, ry, sp], j) => {
    c.strokeStyle = 'rgba(200,220,255,0.35)'; c.lineWidth = 2; c.setLineDash([4, 10]);
    c.beginPath(); c.ellipse(960, 600, rx, ry, -0.12, 0, TAU); c.stroke(); c.setLineDash([]);
    for (let k = 0; k < 6; k++) {
      const a = t * sp + k * TAU / 6 + j, x = 960 + rx * Math.cos(a), y = 600 + ry * Math.sin(a);
      c.fillStyle = K.gold; c.beginPath(); c.arc(x, y, 6 + 2 * Math.sin(a), 0, TAU); c.fill();
    }
  });
}

function glowW(c, x, y, r, rgb, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
  c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// 6. gold dragon rising on red silk: a sculpted dragon surges up out of golden cloud, sways, then arcs its neck over
function sDragonSilk(c, u, t) {
  push(c, lerp(1.1, 1.0, ease(u)), 960, 540);
  c.fillStyle = '#5A0F0C'; c.fillRect(-200, -200, W + 400, H + 400);
  for (let k = 0; k < 9; k++) {
    const y0 = -100 + k * 150, ph = t * 0.35 + k;
    const g = c.createLinearGradient(0, y0, 0, y0 + 150); g.addColorStop(0, 'rgba(160,30,22,0.9)'); g.addColorStop(0.5, 'rgba(210,70,45,0.8)'); g.addColorStop(1, 'rgba(90,15,12,0.9)');
    c.fillStyle = g; c.beginPath(); c.moveTo(-200, y0 + 75);
    for (let x = -200; x <= W + 200; x += 30) c.lineTo(x, y0 + 75 + 50 * Math.sin(x / 300 + ph));
    for (let x = W + 200; x >= -200; x -= 30) c.lineTo(x, y0 + 150 + 50 * Math.sin(x / 300 + ph + 0.4));
    c.fill();
  }
  // spine by integrating curvature: travelling sway waves, plus the neck arcing over late in the shot
  const N = 150, L = 1700, ds = L / N;
  const rise = ease(clamp(u / 0.6, 0, 1)), bend = ease(clamp((u - 0.42) / 0.5, 0, 1));
  let x = 0, y = 0, th = -Math.PI / 2 + 0.08;
  const pts = [[0, 0]];
  for (let i = 1; i <= N; i++) {
    const s = i / N;
    const k = 3.4 * Math.sin(TAU * (1.05 * s - 0.3 * t)) * (0.4 + 0.6 * s) * (1 - 0.7 * bend * s) - 9.5 * bend * smooth((s - 0.45) / 0.55);
    th += k / N; x += Math.cos(th) * ds; y += Math.sin(th) * ds; pts.push([x, y]);
  }
  // place it so the highest point climbs from low in the frame to near the top
  let top = 1e9, topX = 0; pts.forEach(([px, py]) => { if (py < top) { top = py; topX = px; } });
  const dy = lerp(680, 310, rise) - top, dx = lerp(980, 930, bend) - topX;
  pts.forEach(p => { p[0] += dx; p[1] += dy; });
  glowW(c, topX + dx, top + dy + 200, 520, '255,190,90', 0.3);
  const hd = dragon3d(c, pts, s => lerp(100, 46, Math.pow(s, 0.75)),
    { body: '#E7AE45', light: '#FBE2A0', dark: '#A8621E', cellDark: '#B8681F', cellLight: '#E89A3A', belly: '#FFF0C6',
      crest: '#F2B84A', crestEdge: '#9A5A1A', horn: '#FFF0C8', eye: '#3A0A06', side: -1 }, t);
  // golden cloud bank the dragon rises from
  for (let k = 0; k < 9; k++) {
    const cx = ((k * 260 + t * (18 + k * 3)) % (W + 600)) - 300, cy = 1010 + 40 * Math.sin(k * 1.7), r = 210 + 60 * rnd(k + 40);
    glowW(c, cx, cy, r, '255,226,170', 0.45);
  }
  const fog = c.createLinearGradient(0, 900, 0, 1100); fog.addColorStop(0, 'rgba(255,226,170,0)'); fog.addColorStop(1, 'rgba(255,232,190,0.55)');
  c.fillStyle = fog; c.fillRect(-200, 900, W + 400, 400);
  // the pearl appears ahead of the head as the neck arcs over
  const pr = smooth((u - 0.62) / 0.3), qx = hd.x + Math.cos(hd.a) * hd.S * 4, qy = hd.y + Math.sin(hd.a) * hd.S * 4;
  glowW(c, qx, qy, 150, '255,236,180', 0.85 * pr);
  c.fillStyle = '#FFF6DA'; c.beginPath(); c.arc(qx, qy, 30 * pr, 0, TAU); c.fill();
}

// 7. a jade mandala: rings turning in opposite directions
function sMandala(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#04070A'; c.fillRect(0, 0, W, H);
  glow(c, 960, 540, 620, 'rgba(120,200,180,0.25)', 1);
  c.translate(960, 540); const z = lerp(0.9, 1.08, ease(u)); c.scale(z, z);
  const J = ['#9FD8C8', '#5FAF96', '#E8F0EC', '#2E7D5B', '#C9E9DF'];
  const ring = (r, n, dir, k, fn) => { const p = outExp((u - k * 0.06) / 0.5); if (p <= 0) return;
    c.save(); c.rotate(dir * t * 0.06 + k); c.globalAlpha = p; for (let i = 0; i < n; i++) { c.save(); c.rotate(i * TAU / n); fn(r * (0.85 + 0.15 * p)); c.restore(); } c.restore(); c.globalAlpha = 1; };
  ring(470, 36, 1, 0, r => { c.fillStyle = J[1]; c.beginPath(); c.arc(0, -r, 16, 0, TAU); c.fill(); c.strokeStyle = J[2]; c.lineWidth = 2; c.stroke(); });
  ring(410, 18, -1, 1, r => { c.fillStyle = J[0]; c.beginPath(); c.moveTo(0, -r - 40); c.quadraticCurveTo(34, -r, 0, -r + 40); c.quadraticCurveTo(-34, -r, 0, -r - 40); c.fill(); });
  ring(320, 24, 1, 2, r => { c.strokeStyle = J[2]; c.lineWidth = 3; c.beginPath(); c.arc(0, -r, 22, 0, TAU); c.stroke(); });
  ring(250, 6, -1, 3, r => { c.strokeStyle = J[4]; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * 0.866, -r * 0.5); c.stroke(); });
  ring(200, 12, 1, 4, r => { c.fillStyle = J[3]; c.beginPath(); c.ellipse(0, -r * 0.6, 26, r * 0.45, 0, 0, TAU); c.fill(); c.strokeStyle = J[0]; c.lineWidth = 2; c.stroke(); });
  ring(90, 8, -1, 5, r => { c.fillStyle = J[2]; c.beginPath(); c.ellipse(0, -r * 0.55, 18, r * 0.55, 0, 0, TAU); c.fill(); });
  glow(c, 0, 0, 120, 'rgba(255,255,240,0.9)', 0.9); c.fillStyle = '#FFFFF4'; c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.fill();
}

// 8. jade incense burner with rising smoke
function sCenser(c, u, t) {
  push(c, lerp(1.25, 1.0, ease(u)), 960, lerp(520, 560, u));
  c.fillStyle = '#05090A'; c.fillRect(-200, -200, W + 400, H + 400);
  glow(c, 960, 560, 640, 'rgba(90,150,120,0.35)', 1);
  // lotus-leaf base
  c.fillStyle = '#2E5E46'; for (let k = -3; k <= 3; k++) { c.beginPath(); c.ellipse(960 + k * 70, 860 - Math.abs(k) * 6, 80, 26, k * 0.12, 0, TAU); c.fill(); }
  // tripod and bowl
  const jade = c.createLinearGradient(780, 0, 1140, 0); jade.addColorStop(0, '#2F5F4A'); jade.addColorStop(0.45, '#8FC9AE'); jade.addColorStop(1, '#244A3A');
  c.fillStyle = jade;
  [-90, 0, 90].forEach(dx => { c.beginPath(); c.moveTo(960 + dx - 14, 720); c.lineTo(960 + dx * 1.2 - 8, 850); c.lineTo(960 + dx * 1.2 + 8, 850); c.lineTo(960 + dx + 14, 720); c.fill(); });
  c.beginPath(); c.moveTo(800, 600); c.bezierCurveTo(800, 760, 1120, 760, 1120, 600); c.closePath(); c.fill();
  c.fillStyle = '#A9DCC4'; c.fillRect(790, 590, 340, 16);
  // openwork lid: a dome with a circle lattice
  c.save(); c.beginPath(); c.arc(960, 590, 150, Math.PI, TAU); c.closePath(); c.fillStyle = jade; c.fill(); c.clip();
  c.strokeStyle = '#D5F0E2'; c.lineWidth = 4;
  for (let y = 440; y < 600; y += 34) for (let x = 800; x < 1130; x += 34) { c.beginPath(); c.arc(x + ((y / 34) % 2) * 17, y, 18, 0, TAU); c.stroke(); }
  c.restore();
  c.fillStyle = '#BFE6D3'; c.beginPath(); c.arc(960, 430, 18, 0, TAU); c.fill();      // knob
  // smoke: cloud-scroll curls rising from the knob
  for (let k = 0; k < 7; k++) {
    const ph = (t * 0.12 + k / 7) % 1, y = 410 - ph * 380, x = 960 + 70 * Math.sin(ph * 6 + k);
    c.globalAlpha = Math.sin(Math.PI * ph) * 0.8; c.strokeStyle = k % 2 ? '#BFE6D3' : '#7FC3A2'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); for (let q = 0; q <= 30; q++) { const a = q / 30 * TAU * 1.2, r = (30 + ph * 40) * (1 - q / 40); c.lineTo(x + (k % 2 ? 1 : -1) * r * Math.cos(a), y + r * Math.sin(a)); } c.stroke();
  }
  c.globalAlpha = 1;
}

// 10. a row of round end-tiles (sumaksae) along a wall, tracked sideways
function sTiles(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0B0D12'); sky.addColorStop(1, '#1D2029');
  c.fillStyle = sky; c.fillRect(-400, -400, W + 800, H + 800);
  glow(c, 1500, 160, 400, 'rgba(220,225,240,0.35)', 0.8);
  push(c, 1.35, 960, 470);
  const off = lerp(0, 520, ease(u));
  c.fillStyle = '#121419'; c.fillRect(0, 300, W, 120);              // tile body above the row
  for (let k = -2; k < 12; k++) {
    const x = 80 + k * 230 - off % 230 + 115, y = 470, r = 98;
    c.fillStyle = '#1A1C22'; c.fillRect(x - 100, 250, 200, 220);
    c.strokeStyle = '#2A2D36'; c.lineWidth = 3; for (let q = 0; q < 6; q++) { c.beginPath(); c.moveTo(x - 100 + q * 40, 250); c.lineTo(x - 100 + q * 40, 400); c.stroke(); }
    const g = c.createRadialGradient(x - 30, y - 40, 10, x, y, r); g.addColorStop(0, '#5A5E68'); g.addColorStop(1, '#22252C');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = '#6D727E'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r - 10, 0, TAU); c.stroke();
    c.fillStyle = '#6D727E';                                          // embossed lotus
    for (let p = 0; p < 8; p++) { c.save(); c.translate(x, y); c.rotate(p * TAU / 8); c.beginPath(); c.ellipse(0, -42, 13, 30, 0, 0, TAU); c.fill(); c.restore(); }
    c.fillStyle = '#8D929E'; c.beginPath(); c.arc(x, y, 16, 0, TAU); c.fill();
    for (let p = 0; p < 16; p++) { c.beginPath(); c.arc(x + 76 * Math.cos(p * TAU / 16), y + 76 * Math.sin(p * TAU / 16), 4, 0, TAU); c.fill(); }
    c.strokeStyle = 'rgba(230,235,250,0.55)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, -2.4, -1.0); c.stroke();   // moonlit rim
  }
  c.fillStyle = '#0C0D11'; c.fillRect(-400, 590, W + 800, 700);                 // wall below
  c.strokeStyle = '#1C1E25'; c.lineWidth = 3;
  for (let r = 0; r < 9; r++) { const y = 630 + r * 44; c.beginPath(); c.moveTo(-400, y); c.lineTo(W + 400, y); c.stroke();
    for (let x = -400 + (r % 2) * 60 - off % 120; x < W + 400; x += 120) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 44); c.stroke(); } }
  c.fillStyle = '#7A2A20'; c.fillRect(0, 600, W, 10);
  dust(c, t, 30, 150, '#DDE3F0', 0.35);
}

// 12. flying through a corridor of red pillars
function sCorridor(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#0B0605'; c.fillRect(0, 0, W, H);
  const vx = 960, vy = 500, F = 520;
  glow(c, vx, vy, 360, 'rgba(255,220,170,0.7)', 0.9);
  c.fillStyle = '#2A1A12'; c.beginPath(); c.moveTo(0, H); c.lineTo(vx, vy); c.lineTo(W, H); c.fill();          // floor
  c.strokeStyle = 'rgba(120,80,50,0.5)'; c.lineWidth = 2;
  for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(vx + k * 240, H); c.lineTo(vx, vy); c.stroke(); }
  const travel = t * 1.4;                                              // steady pace
  const items = [];
  for (let k = 0; k < 14; k++) { const z = ((k * 1.2 - travel) % 16.8 + 16.8) % 16.8 + 0.6; items.push(z); }
  items.sort((a, b) => b - a).forEach(z => {
    const s = F / (z * 100), hw = 560 * s, top = vy - 620 * s, bot = vy + 520 * s, pw = 80 * s;
    const a = clamp((16 - z) / 3, 0, 1) * clamp((z - 0.6) / 0.6, 0, 1);
    c.globalAlpha = a;
    [-1, 1].forEach(sd => {
      const x = vx + sd * hw;
      const g = c.createLinearGradient(x - pw / 2, 0, x + pw / 2, 0); g.addColorStop(0, '#5A1810'); g.addColorStop(0.45, '#B33A28'); g.addColorStop(1, '#3E0F0A');
      c.fillStyle = g; c.fillRect(x - pw / 2, top, pw, bot - top);
    });
    c.fillStyle = '#2E7D5B'; c.fillRect(vx - hw - pw, top - 60 * s, 2 * (hw + pw), 60 * s);                    // beam
    c.fillStyle = '#2A4F8F'; c.fillRect(vx - hw - pw, top - 78 * s, 2 * (hw + pw), 18 * s);
    c.fillStyle = K.gold; for (let q = -4; q <= 4; q++) { c.beginPath(); c.arc(vx + q * hw / 4.5, top - 30 * s, 10 * s, 0, TAU); c.fill(); }
  });
  c.globalAlpha = 1;
  const v = c.createRadialGradient(vx, vy, 300, vx, vy, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// 14. a glowing pearl rising over a pale lotus
function sPearl(c, u, t) {
  push(c, lerp(1.0, 1.08, ease(u)), 960, 560);
  c.fillStyle = '#040608'; c.fillRect(-200, -200, W + 400, H + 400);
  const rise = ease((u - 0.1) / 0.6), py = lerp(700, 430, rise);
  for (let k = 0; k < 12; k++) {                                      // light rays
    c.save(); c.translate(960, py); c.rotate(k * TAU / 12 + t * 0.05); c.globalAlpha = 0.07 * rise; c.fillStyle = '#E8F4FF';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(-30, -900); c.lineTo(30, -900); c.fill(); c.restore();
  }
  c.globalAlpha = 1;
  // lotus
  [[9, 260, '#6E9C94'], [8, 210, '#A9CFC6'], [7, 160, '#DCEDE8']].forEach(([n, len, col], layer) => {
    for (let k = 0; k < n; k++) {
      const a = -Math.PI / 2 + (k - (n - 1) / 2) * (0.36 - layer * 0.04);
      c.save(); c.translate(960, 800); c.rotate(a + Math.PI / 2); c.scale(1, 0.55);
      c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-len * 0.35, -len * 0.4, -len * 0.18, -len * 0.92, 0, -len);
      c.bezierCurveTo(len * 0.18, -len * 0.92, len * 0.35, -len * 0.4, 0, 0); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 2; c.stroke(); c.restore();
    }
  });
  glow(c, 960, py, 260, 'rgba(200,230,255,0.9)', 0.9);
  const g = c.createRadialGradient(935, py - 25, 10, 960, py, 70); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#8FB4D8');
  c.fillStyle = g; c.beginPath(); c.arc(960, py, 70, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3;                // swirl inside the pearl
  c.beginPath(); for (let q = 0; q <= 40; q++) { const a = t * 0.6 + q / 40 * TAU * 1.4, r = 52 * (1 - q / 50); c.lineTo(960 + r * Math.cos(a), py + r * Math.sin(a) * 0.6); } c.stroke();
  dust(c, t, 40, 180, '#DDEBFF', 0.5);
}

// 15. a white dragon rising through clouds
function sWhiteDragon(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.translate(0, lerp(80, -40, ease(u)));
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#050A1C'); sky.addColorStop(1, '#14244A');
  c.fillStyle = sky; c.fillRect(0, -200, W, H + 400);
  const cloud = (x, y, s, a) => { c.globalAlpha = a; c.fillStyle = '#2B4170';
    [[0, 0, 90], [80, -20, 70], [-80, -10, 70], [150, 10, 50], [-150, 12, 50]].forEach(([dx, dy, r]) => { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, TAU); c.fill(); });
    c.strokeStyle = '#6F8BC4'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 60 * s, Math.PI, TAU); c.stroke(); c.globalAlpha = 1; };
  for (let k = 0; k < 7; k++) cloud(((k * 330 + t * 18) % (W + 400)) - 200, 760 + (k % 3) * 90, 1.2, 0.9);
  // dynamic ascent: the dragon surges head-first along a winding sky path; the body follows the head's track,
  // with a wave that travels from head to tail and grows toward the tail
  // a long dragon climbs steeply in wide bends, gathering speed until it soars out of the top of the frame
  const DX = 300, DY = -900, DL = Math.hypot(DX, DY), PX = -DY / DL, PY = DX / DL;
  const Q = v => { const sw = 140 * Math.sin(TAU * 0.85 * v); return [760 + DX * v + PX * sw, 1150 + DY * v + PY * sw]; };
  const LEN = 1.25, head = 0.3 + 1.75 * Math.pow(clamp(u, 0, 1), 1.2);   // slow, steady climb   // starts hidden in the cloud sea   // fully gone just before the next scene
  const P = s => {
    const v = head - LEN * (1 - s), [x, y] = Q(v), [x2, y2] = Q(v + 0.003);
    const n = Math.atan2(y2 - y, x2 - x) + Math.PI / 2;
    const wave = 14 * Math.sin(TAU * 1.6 * s + t * 2.0) * (0.15 + 0.85 * (1 - s));
    return [x + Math.cos(n) * wave, y + Math.sin(n) * wave];
  };
  // wind trails streaming off the body
  c.strokeStyle = 'rgba(200,215,245,0.35)'; c.lineWidth = 3; c.lineCap = 'round';
  for (let k = 0; k < 6; k++) {
    const s0 = 0.15 + k * 0.13, [x0, y0] = P(s0), [x1, y1] = P(Math.max(0, s0 - 0.05));
    const a2 = Math.atan2(y0 - y1, x0 - x1), L3 = 120 + 60 * Math.sin(t * 3 + k);
    c.beginPath(); c.moveTo(x0 - Math.cos(a2) * 40, y0 - Math.sin(a2) * 40 + (k % 2 ? 40 : -40));
    c.lineTo(x0 - Math.cos(a2) * (40 + L3), y0 - Math.sin(a2) * (40 + L3) + (k % 2 ? 40 : -40)); c.stroke();
  }
  // it fades into the high sky as the scene ends
  c.globalAlpha = 1 - smooth((u - 0.72) / 0.28);
  dragon(c, P, 54, { body: '#EEF2FA', scale: '#8FA8D8', fin: '#BFD0F0', eye: '#1F3C88', tempo: 0.8, pearl: '#F3D98B', n: 160 }, t, 1);
  c.globalAlpha = 1;
  // a dense sea of cloud in front: the dragon bursts out of it
  c.fillStyle = '#22365F'; c.beginPath(); c.moveTo(-200, H + 300);
  for (let x = -200; x <= W + 200; x += 20) c.lineTo(x, 900 + 26 * Math.sin(x / 90 + t * 0.6) + 18 * Math.sin(x / 37 - t * 0.4));
  c.lineTo(W + 200, H + 300); c.closePath(); c.fill();
  // cloud churned up where the dragon breaks through
  const [ex] = Q(0.3 + 0.25 * 0), burst = smooth(u / 0.2) * (1 - smooth((u - 0.35) / 0.4));
  for (let k = 0; k < 9; k++) {
    const a4 = -Math.PI / 2 + (k - 4) * 0.32, d = 60 + 140 * smooth(u / 0.45);
    c.globalAlpha = burst * 0.85; c.fillStyle = k % 2 ? '#3A5288' : '#2B4170';
    c.beginPath(); c.arc(ex + Math.cos(a4) * d, 905 + Math.sin(a4) * d * 0.45, 46 - Math.abs(k - 4) * 4, 0, TAU); c.fill();
  }
  c.globalAlpha = 1;
  for (let k = 0; k < 5; k++) cloud(((k * 470 - t * 25) % (W + 400) + W + 400) % (W + 400) - 200, 960 + (k % 2) * 60, 1.5, 0.95);
}

// 17. misty mountains and a crane
function sSansu(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.translate(-lerp(0, 120, ease(u)), 0);
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#C9CFD9'); sky.addColorStop(1, '#EDEBE4');
  c.fillStyle = sky; c.fillRect(-100, 0, W + 300, H);
  glow(c, 1450, 260, 160, 'rgba(255,255,255,0.9)', 0.9);
  const layers = [['#A7B1C2', 420, 0.15], ['#7E8BA2', 520, 0.3], ['#56637C', 640, 0.5], ['#333D52', 780, 0.8]];
  layers.forEach(([col, base, par], li) => {
    c.save(); c.translate(lerp(0, 120, ease(u)) * (1 - par), 0);
    c.fillStyle = col; c.beginPath(); c.moveTo(-200, H);
    for (let x = -200; x <= W + 300; x += 10) {
      const k = Math.floor((x + 200) / 170), f = ((x + 200) % 170) / 170;
      const hgt = 140 + 160 * rnd(k + li * 20), y = base - hgt * Math.pow(Math.sin(Math.PI * f), 0.7);
      c.lineTo(x, y);
    }
    c.lineTo(W + 300, H); c.closePath(); c.fill();
    const mist = c.createLinearGradient(0, base - 40, 0, base + 120); mist.addColorStop(0, 'rgba(237,235,228,0)'); mist.addColorStop(1, 'rgba(237,235,228,0.85)');
    c.fillStyle = mist; c.fillRect(-200, base - 40, W + 500, 160); c.restore();
  });
  // pine on a near ridge
  c.strokeStyle = '#2B2622'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(300, 1000); c.quadraticCurveTo(260, 860, 340, 760); c.stroke();
  c.fillStyle = '#2D3B33'; [[340, 760, 90], [270, 810, 60], [400, 800, 70]].forEach(([x, y, r]) => { c.beginPath(); c.ellipse(x, y, r, r * 0.35, 0, 0, TAU); c.fill(); });
  crane(c, lerp(1900, 500, u), lerp(360, 300, u) + 20 * Math.sin(t), 1.5, Math.sin(t * 5), -1);
  crane(c, lerp(2150, 800, u), lerp(420, 380, u) + 15 * Math.sin(t + 1), 1.0, Math.sin(t * 5 + 1.5), -1);
}

// 18. the red sun rising over rows of peaks and a sea of waves
function sSunPeaks(c, u, t) {
  push(c, lerp(1.15, 1.0, ease(u)), 960, 560);
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#1A2346'); sky.addColorStop(1, '#5C5E8A');
  c.fillStyle = sky; c.fillRect(-200, -200, W + 400, H + 400);
  const sy = lerp(760, 460, ease(u));
  glow(c, 960, sy, 700, 'rgba(230,80,50,0.55)', 1);
  c.fillStyle = '#C8342B'; c.beginPath(); c.arc(960, sy, 330, 0, TAU); c.fill();
  c.fillStyle = K.ivory; c.beginPath(); c.arc(300, 200, 40, 0, TAU); c.fill(); c.beginPath(); c.arc(1640, 170, 26, 0, TAU); c.fill();
  for (let k = -1; k <= 9; k++) {                                         // peaks with contour lines
    const x = k * 215 + 60, hw = 120, top = 430 + (k % 2) * 60 + Math.abs(k - 4) * 12;
    const g = c.createLinearGradient(0, top, 0, 860); g.addColorStop(0, '#DDE6F2'); g.addColorStop(1, '#5D6E98');
    c.fillStyle = g; c.beginPath(); c.moveTo(x - hw, 860); c.bezierCurveTo(x - hw * 0.6, 860, x - hw * 0.5, top, x, top); c.bezierCurveTo(x + hw * 0.5, top, x + hw * 0.6, 860, x + hw, 860); c.fill();
    c.strokeStyle = 'rgba(60,70,110,0.55)'; c.lineWidth = 2;
    for (let q = 1; q <= 6; q++) { const s = 1 - q * 0.13, yy = lerp(860, top, s); c.beginPath(); c.moveTo(x - hw * s, 860); c.bezierCurveTo(x - hw * s * 0.6, 860, x - hw * s * 0.5, yy, x, yy + 4 * q); c.bezierCurveTo(x + hw * s * 0.5, yy, x + hw * s * 0.6, 860, x + hw * s, 860); c.stroke(); }
  }
  waves(c, t, 850, 1100, '#2B3A6B', '#DDE6F2', 40, 0.6);
}
