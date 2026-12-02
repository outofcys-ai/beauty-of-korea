// Two new scenes: Gwanghwamun at blue hour, and the gilt-bronze pensive bodhisattva (Bangasayusang).

// ---------- Gwanghwamun ----------
function sGwanghwamun(c, u, t) {
  const z = lerp(1.0, 1.18, ease(u));
  c.setTransform(z, 0, 0, z, W / 2 * (1 - z), 600 * (1 - z));
  const lit = smooth((u - 0.05) / 0.35);                         // lights come on
  // blue-hour sky
  const sky = c.createLinearGradient(0, 0, 0, 700);
  sky.addColorStop(0, '#13235A'); sky.addColorStop(0.6, '#2E4C9A'); sky.addColorStop(1, '#6E86C8');
  c.fillStyle = sky; c.fillRect(-300, -300, W + 600, 1000);
  c.fillStyle = '#F3F1FF';
  for (let i = 0; i < 40; i++) { c.globalAlpha = (1 - lit * 0.7) * (0.3 + 0.5 * rnd(i + 900)); c.beginPath(); c.arc(rnd(i + 901) * W, rnd(i + 902) * 360, 1.2 + rnd(i + 903) * 1.5, 0, TAU); c.fill(); }
  c.globalAlpha = 1;
  // Bugaksan behind
  c.fillStyle = '#1C2C55'; c.beginPath(); c.moveTo(500, 520);
  c.quadraticCurveTo(700, 330, 860, 380); c.quadraticCurveTo(960, 300, 1080, 370); c.quadraticCurveTo(1250, 420, 1420, 520); c.closePath(); c.fill();
  // plaza
  const pl = c.createLinearGradient(0, 760, 0, H); pl.addColorStop(0, '#3A3A48'); pl.addColorStop(1, '#17171E');
  c.fillStyle = pl; c.fillRect(-300, 760, W + 600, 600);
  c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 2;
  for (let k = -12; k <= 12; k++) { c.beginPath(); c.moveTo(960 + k * 40, 770); c.lineTo(960 + k * 260, H + 200); c.stroke(); }
  // side walls
  const wallCol = (y0, y1) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, lerpCol('#5B5A66', '#D9C291', lit)); g.addColorStop(1, lerpCol('#45444E', '#F2DDAE', lit)); return g; };
  c.fillStyle = wallCol(640, 770); c.fillRect(-300, 650, 640, 120); c.fillRect(1580, 650, 640, 120);
  c.fillStyle = '#20232E'; c.fillRect(-300, 630, 640, 22); c.fillRect(1580, 630, 640, 22);
  // main stone base with block courses
  c.fillStyle = wallCol(560, 770); c.fillRect(330, 560, 1260, 210);
  c.strokeStyle = 'rgba(120,90,50,0.35)'; c.lineWidth = 2;
  for (let r = 0; r < 6; r++) { const y = 560 + r * 35; c.beginPath(); c.moveTo(330, y); c.lineTo(1590, y); c.stroke();
    for (let x = 330 + (r % 2) * 40; x < 1590; x += 80) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 35); c.stroke(); } }
  // three arched gates, glowing doors
  [[700, 95], [960, 110], [1220, 95]].forEach(([x, hw], i) => {
    const top = 600 - (i === 1 ? 15 : 0);
    c.save(); c.beginPath(); c.moveTo(x - hw, 770); c.lineTo(x - hw, top + hw); c.arc(x, top + hw, hw, Math.PI, 0); c.lineTo(x + hw, 770); c.closePath();
    c.strokeStyle = lerpCol('#555', '#FFF1D0', lit); c.lineWidth = 5; c.stroke(); c.clip();
    const dg = c.createLinearGradient(0, top, 0, 770); dg.addColorStop(0, lerpCol('#2A1A16', '#F08A3E', lit)); dg.addColorStop(1, lerpCol('#20140F', '#B9461F', lit));
    c.fillStyle = dg; c.fillRect(x - hw, top, hw * 2, 200);
    c.strokeStyle = 'rgba(90,30,10,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, top); c.lineTo(x, 770); c.stroke();
    c.fillStyle = 'rgba(255,220,150,0.5)'; for (let k = 0; k < 5; k++) for (let j = 0; j < 2; j++) { c.beginPath(); c.arc(x + (j ? 1 : -1) * hw * 0.5, top + hw * 0.7 + k * 30, 3, 0, TAU); c.fill(); }
    c.restore();
    glow(c, x, 700, 180, 'rgba(255,150,70,0.6)', lit * 0.6);
  });
  // parapet on top of the base
  c.fillStyle = '#2A2C38'; c.fillRect(330, 548, 1260, 16);
  for (let x = 345; x < 1580; x += 46) { c.fillStyle = lerpCol('#3A3C48', '#E8D7B6', lit); c.fillRect(x, 528, 30, 20); }
  // lower storey (columns + dancheong)
  const pav = (x0, x1, y0, y1) => {
    c.fillStyle = '#5A1E16'; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    for (let x = x0; x <= x1; x += (x1 - x0) / 8) { c.fillStyle = '#8C2A1E'; c.fillRect(x - 6, y0, 12, y1 - y0); }
    c.fillStyle = lerpCol('#1C3A30', '#3E8E6B', lit); c.fillRect(x0 - 10, y0, x1 - x0 + 20, 26);
    for (let x = x0; x < x1; x += 22) { c.fillStyle = (x / 22) % 2 < 1 ? lerpCol('#3A1A16', '#C8442E', lit) : lerpCol('#1A2A44', '#3C6EB8', lit); c.fillRect(x, y0 + 26, 22, 10); }
    glow(c, (x0 + x1) / 2, y0 + 20, (x1 - x0) * 0.55, 'rgba(255,210,120,0.55)', lit * 0.7);
  };
  const roof = (x0, x1, y, h, over) => {
    c.fillStyle = '#1B1D26'; c.beginPath();
    c.moveTo(x0 - over, y - 18); c.quadraticCurveTo(x0 - over * 0.4, y + 6, x0 + 40, y - h * 0.45);
    c.lineTo(x0 + 90, y - h); c.lineTo(x1 - 90, y - h); c.lineTo(x1 - 40, y - h * 0.45);
    c.quadraticCurveTo(x1 + over * 0.4, y + 6, x1 + over, y - 18); c.lineTo(x1 + over * 0.7, y + 8); c.lineTo(x0 - over * 0.7, y + 8); c.closePath(); c.fill();
    c.strokeStyle = lerpCol('#2A2D38', '#7A6A48', lit); c.lineWidth = 3; c.stroke();
    c.strokeStyle = '#2A2D38'; c.lineWidth = 2;
    for (let x = x0 + 60; x < x1 - 60; x += 14) { c.beginPath(); c.moveTo(x, y - h + 4); c.lineTo(x + (x - 960) * 0.06, y - 6); c.stroke(); }   // tile rows
    c.fillStyle = '#2E3140'; c.fillRect(x0 + 90, y - h - 10, x1 - x0 - 180, 12);                                                         // ridge
    [x0 + 90, x1 - 90].forEach((x, i) => { c.beginPath(); c.moveTo(x, y - h - 10); c.lineTo(x + (i ? 1 : -1) * 6, y - h - 34); c.lineTo(x + (i ? -1 : 1) * 14, y - h - 10); c.fill(); });
    c.fillStyle = '#2A2C38'; for (let k = 0; k < 6; k++) { [x0 - over * 0.55 + k * 16, x1 + over * 0.55 - k * 16].forEach(x => { c.beginPath(); c.arc(x, y - 22 - k * 5, 5, 0, TAU); c.fill(); }); }   // japsang
    glow(c, 960, y + 10, (x1 - x0) * 0.5, 'rgba(255,200,110,0.4)', lit * 0.6);
  };
  pav(560, 1360, 450, 530);
  roof(520, 1400, 455, 70, 120);
  pav(640, 1280, 330, 395);
  roof(600, 1320, 335, 95, 110);
  // name plaque
  c.fillStyle = '#121212'; c.fillRect(905, 360, 110, 34); c.strokeStyle = lerpCol('#444', '#E8C15A', lit); c.lineWidth = 3; c.strokeRect(905, 360, 110, 34);
  c.fillStyle = lerpCol('#666', '#F3D98B', lit); c.font = '700 24px "Noto Serif CJK KR", serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('光化門', 960, 378);
  // long-exposure light trails across the plaza
  for (let k = 0; k < 6; k++) {
    const y = 790 + k * 9, sp = 0.55 + rnd(k + 70) * 0.5, dir = k % 2 ? 1 : -1;
    const head = ((t * sp * 900 * dir) % (W + 1400) + W + 1400) % (W + 1400) - 700;
    const g = c.createLinearGradient(head - dir * 600, 0, head, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, k % 2 ? 'rgba(255,90,70,0.9)' : 'rgba(255,240,220,0.9)');
    c.strokeStyle = g; c.lineWidth = 3; c.beginPath(); c.moveTo(head - dir * 600, y); c.lineTo(head, y); c.stroke();
  }
  // a pair of haetae on guard
  [300, 1620].forEach((x, i) => { c.fillStyle = lerpCol('#2A2A30', '#BFAE90', lit * 0.8);
    c.fillRect(x - 26, 730, 52, 40); c.beginPath(); c.ellipse(x, 712, 26, 22, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(x + (i ? -14 : 14), 690, 15, 0, TAU); c.fill(); });
}
function lerpCol(a, b, m) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a.length === 4 ? '#' + [...a.slice(1)].map(ch => ch + ch).join('') : a), B = p(b.length === 4 ? '#' + [...b.slice(1)].map(ch => ch + ch).join('') : b);
  return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(m, 0, 1))).join(',') + ')';
}

// ---------- Gilt-bronze pensive bodhisattva ----------
let STATUE = null;
function statueLayer() { if (!STATUE) STATUE = mk(); return STATUE; }
function drawStatue(s, t) {
  const L = '#CF9F4E', B = '#7A5222', D = '#2C1B09', INK = 'rgba(28,16,5,0.65)';
  s.lineJoin = 'round'; s.lineCap = 'round';
  // shaded fill: light from the upper left
  const shade = (x0, y0, x1, y1) => { const g = s.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, L); g.addColorStop(0.5, B); g.addColorStop(1, D); return g; };
  const outline = (w) => { s.strokeStyle = INK; s.lineWidth = w || 2.5; s.stroke(); };
  // a rounded, tapering limb between two points
  const limb = (x0, y0, x1, y1, w0, w1) => {
    const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a);
    const g = s.createLinearGradient(x0 + nx * w0, y0 + ny * w0, x0 - nx * w0, y0 - ny * w0);
    g.addColorStop(0, L); g.addColorStop(0.45, B); g.addColorStop(1, D);
    s.fillStyle = g; s.beginPath();
    s.moveTo(x0 + nx * w0, y0 + ny * w0); s.lineTo(x1 + nx * w1, y1 + ny * w1);
    s.arc(x1, y1, w1, a + Math.PI / 2, a - Math.PI / 2, true);
    s.lineTo(x0 - nx * w0, y0 - ny * w0); s.arc(x0, y0, w0, a - Math.PI / 2, a + Math.PI / 2, true);
    s.closePath(); s.fill(); outline(2);
  };
  const blob = (x, y, rx, ry, rot) => { s.fillStyle = shade(x - rx, y - ry, x + rx, y + ry); s.beginPath(); s.ellipse(x, y, rx, ry, rot || 0, 0, TAU); s.fill(); outline(2); };

  // lotus footrest
  s.fillStyle = shade(900, 950, 1120, 1000);
  for (let k = 0; k < 7; k++) { s.beginPath(); s.ellipse(1012 + (k - 3) * 24, 972, 16, 24, (k - 3) * 0.18, 0, TAU); s.fill(); outline(1.5); }
  // pendant left leg, mostly hidden by the drapery
  limb(1010, 700, 1016, 935, 30, 22);
  // round seat draped in layered, flowing folds
  for (let k = 3; k >= 0; k--) {
    const top = 660 + k * 72, bot = top + 120, x0 = 812 + k * 4, x1 = 1092 - k * 6;
    s.fillStyle = shade(x0, top, x1, bot); s.beginPath(); s.moveTo(x0, top);
    s.quadraticCurveTo(952, top - 18, x1, top);
    s.lineTo(x1 + 8, bot - 20);
    for (let j = 0; j < 7; j++) { const xa = x1 + 8 - (j + 1) * (x1 - x0 + 16) / 7; s.quadraticCurveTo(xa + (x1 - x0) / 14, bot + 14 + (j % 2) * 8, xa, bot - 10); }
    s.lineTo(x0, top); s.closePath(); s.fill(); outline(2);
    s.strokeStyle = 'rgba(255,220,150,0.25)'; s.lineWidth = 2;
    for (let j = 0; j < 4; j++) { s.beginPath(); s.moveTo(x0 + 30 + j * 60, top + 10); s.quadraticCurveTo(x0 + 50 + j * 60, top + 60, x0 + 36 + j * 60, bot - 14); s.stroke(); }
  }
  blob(1018, 952, 34, 14, 0);                                                              // left foot on the lotus
  // slender torso, slight lean toward the raised hand
  s.fillStyle = shade(880, 400, 1040, 610); s.beginPath();
  s.moveTo(905, 408); s.quadraticCurveTo(960, 394, 1022, 408);
  s.quadraticCurveTo(1030, 470, 1006, 540); s.quadraticCurveTo(1018, 580, 1012, 615);
  s.lineTo(908, 615); s.quadraticCurveTo(902, 575, 914, 540); s.quadraticCurveTo(890, 470, 905, 408);
  s.closePath(); s.fill(); outline(2.5);
  s.strokeStyle = 'rgba(255,228,160,0.6)'; s.lineWidth = 3;
  s.beginPath(); s.moveTo(916, 424); s.quadraticCurveTo(962, 456, 1008, 424); s.stroke();            // round necklace
  s.strokeStyle = INK; s.lineWidth = 2; s.beginPath(); s.moveTo(910, 600); s.quadraticCurveTo(960, 612, 1012, 600); s.stroke();   // waist band
  // crossed right leg: thigh out to the big rounded knee, shin across to the left knee, foot turned sole-up
  limb(990, 625, 832, 652, 46, 40);
  blob(822, 655, 48, 44, 0);
  limb(838, 672, 1078, 652, 34, 24);
  s.fillStyle = shade(1070, 620, 1160, 670); s.beginPath();
  s.moveTo(1072, 640); s.quadraticCurveTo(1110, 618, 1150, 626); s.quadraticCurveTo(1166, 640, 1150, 656); s.quadraticCurveTo(1110, 670, 1074, 666); s.closePath(); s.fill(); outline(2);
  // left arm resting, hand on the right ankle
  limb(1022, 418, 1058, 528, 20, 16);
  limb(1058, 528, 1076, 628, 16, 13);
  blob(1080, 640, 22, 15, 0.3);
  // right arm: elbow on the knee, forearm up to the cheek
  limb(906, 418, 842, 610, 21, 17);
  limb(842, 610, 918, 360, 17, 13);
  s.fillStyle = shade(905, 300, 950, 370); s.beginPath();                                                 // hand with two fingers touching the cheek
  s.ellipse(922, 348, 15, 20, -0.4, 0, TAU); s.fill(); outline(2);
  limb(926, 336, 938, 300, 5.5, 4.5); limb(932, 340, 946, 308, 5, 4);
  // neck with folds
  s.fillStyle = shade(938, 355, 985, 405); s.fillRect(940, 355, 44, 48);
  s.strokeStyle = INK; s.lineWidth = 2;
  for (let k = 0; k < 2; k++) { s.beginPath(); s.moveTo(941, 370 + k * 12); s.quadraticCurveTo(962, 376 + k * 12, 983, 370 + k * 12); s.stroke(); }
  // head, bowed slightly toward the hand
  s.save(); s.translate(964, 292); s.rotate(-0.08);
  blob(-58, 8, 9, 30, 0.1); blob(58, 8, 9, 30, -0.1);                                                     // long earlobes
  s.fillStyle = (() => { const g = s.createRadialGradient(-18, -22, 6, 0, 0, 80); g.addColorStop(0, L); g.addColorStop(0.6, B); g.addColorStop(1, D); return g; })();
  s.beginPath(); s.ellipse(0, 0, 52, 66, 0, 0, TAU); s.fill(); outline(2.5);
  // low crown with three rounded peaks
  s.fillStyle = shade(-58, -112, 58, -46); s.beginPath(); s.moveTo(-54, -42);
  s.quadraticCurveTo(-62, -76, -44, -94); s.quadraticCurveTo(-30, -78, -16, -82); s.quadraticCurveTo(0, -110, 16, -82);
  s.quadraticCurveTo(30, -78, 44, -94); s.quadraticCurveTo(62, -76, 54, -42); s.quadraticCurveTo(0, -54, -54, -42); s.closePath(); s.fill(); outline(2);
  s.strokeStyle = 'rgba(255,228,160,0.6)'; s.lineWidth = 2.5; s.beginPath(); s.moveTo(-52, -46); s.quadraticCurveTo(0, -58, 52, -46); s.stroke();
  // serene face: downcast eyes, arched brows, long nose, the archaic smile
  s.strokeStyle = 'rgba(30,16,4,0.85)'; s.lineWidth = 2.5;
  s.beginPath(); s.arc(-21, -2, 12, 0.3, Math.PI - 0.3); s.stroke(); s.beginPath(); s.arc(21, -2, 12, 0.3, Math.PI - 0.3); s.stroke();
  s.beginPath(); s.moveTo(-36, -16); s.quadraticCurveTo(-21, -27, -6, -15); s.moveTo(6, -15); s.quadraticCurveTo(21, -27, 36, -16); s.stroke();
  s.beginPath(); s.moveTo(-1, -12); s.quadraticCurveTo(-4, 14, -2, 22); s.quadraticCurveTo(2, 27, 8, 23); s.stroke();
  s.beginPath(); s.moveTo(-15, 38); s.quadraticCurveTo(0, 46, 15, 38); s.stroke();
  s.beginPath(); s.moveTo(-15, 38); s.lineTo(-18, 35); s.moveTo(15, 38); s.lineTo(18, 35); s.stroke();       // upturned corners
  s.restore();
}
function sBangasayu(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  const bg = c.createRadialGradient(960, 380, 100, 960, 520, 1100);
  bg.addColorStop(0, '#7A3524'); bg.addColorStop(0.45, '#42190F'); bg.addColorStop(1, '#0F0504');
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(20,8,5,0.7)'; c.beginPath(); c.ellipse(960, 1010, 760, 90, 0, 0, TAU); c.fill();          // round platform
  const z = lerp(1.25, 1.0, ease(u)), cy = lerp(430, 560, ease(u));
  c.setTransform(z, 0, 0, z, W / 2 - z * 960, H / 2 - z * cy);
  const show = smooth(u / 0.3);
  glow(c, 960, 250, 420, 'rgba(255,215,150,0.55)', 0.7 * show);                                                  // overhead light
  c.save(); c.globalAlpha = 0.55 * smooth((u - 0.35) / 0.4); c.strokeStyle = '#E7C47A'; c.lineWidth = 3;     // halo behind the head
  c.beginPath(); c.arc(960, 300, 120, 0, TAU); c.stroke(); c.globalAlpha *= 0.5; c.beginPath(); c.arc(960, 300, 140, 0, TAU); c.stroke(); c.restore();
  // statue on its own layer so the light sweep stays on the bronze
  const L = statueLayer(), s = L.getContext('2d');
  s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, W, H);
  drawStatue(s, t);
  s.globalCompositeOperation = 'source-atop';
  const sx = lerp(650, 1300, (u * 1.2) % 1), sg = s.createLinearGradient(sx - 140, 0, sx + 140, 0);
  sg.addColorStop(0, 'rgba(255,230,160,0)'); sg.addColorStop(0.5, 'rgba(255,236,180,0.55)'); sg.addColorStop(1, 'rgba(255,230,160,0)');
  s.fillStyle = sg; s.save(); s.translate(sx, 500); s.rotate(0.35); s.translate(-sx, -500); s.fillRect(sx - 160, -200, 320, 1500); s.restore();
  s.globalCompositeOperation = 'source-over';
  c.globalAlpha = show; c.drawImage(L, 0, 0); c.globalAlpha = 1;
  dust(c, t, 40, 333, '#F6D9A0', 0.45);
}
