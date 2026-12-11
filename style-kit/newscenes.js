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

// ===================== National Museum of Korea piece =====================

// building with the great central opening, reflected in the Mirror Pond at dawn
function sMuseum(c, u, t) {
  const z = lerp(1.0, 1.12, ease(u));
  c.setTransform(z, 0, 0, z, W / 2 * (1 - z), 560 * (1 - z));
  const sky = c.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, '#0E1B3D'); sky.addColorStop(0.55, '#3B4E86'); sky.addColorStop(1, '#E2A99A');
  c.fillStyle = sky; c.fillRect(-200, -200, W + 400, 820);
  const lit = smooth((u - 0.1) / 0.4), WY = 640;
  const building = () => {
    const g = c.createLinearGradient(0, 360, 0, WY); g.addColorStop(0, '#C9C6BE'); g.addColorStop(1, '#8F8C86');
    c.fillStyle = '#2A2D36'; c.fillRect(120, 350, 1680, 14);                              // thin roof slab
    c.fillStyle = g; c.fillRect(160, 364, 600, WY - 364); c.fillRect(1160, 364, 600, WY - 364);
    c.fillStyle = '#9A978F'; c.fillRect(760, 364, 400, 40);                                // lintel over the opening
    c.strokeStyle = 'rgba(70,70,80,0.35)'; c.lineWidth = 2;                               // vertical fins
    for (let x = 175; x < 1760; x += 22) { if (x > 760 && x < 1160) continue; c.beginPath(); c.moveTo(x, 372); c.lineTo(x, WY - 30); c.stroke(); }
    c.fillStyle = '#3A3A44'; c.fillRect(160, WY - 30, 600, 30); c.fillRect(1160, WY - 30, 600, 30);
    for (let k = 0; k < 18; k++) { const x = k < 9 ? 190 + k * 62 : 1190 + (k - 9) * 62;              // warm windows along both wings
      c.fillStyle = lerpCol('#3A3A44', '#F4C25B', lit * (0.6 + 0.4 * rnd(k + 5))); c.fillRect(x, WY - 24, 22, 16); }
    c.fillStyle = 'rgba(255,230,200,0.10)'; c.fillRect(760, 404, 400, WY - 404);           // the open court glows faintly
    c.fillStyle = '#4A4A54'; for (let k = 0; k < 4; k++) c.fillRect(800 + k * 100, WY - 70, 26, 70);   // stairs/columns in the court
  };
  building();
  // reflection in the pond
  c.save(); c.beginPath(); c.rect(-200, WY, W + 400, 500); c.clip();
  c.translate(0, 2 * WY); c.scale(1, -1); c.globalAlpha = 0.45; building(); c.restore();
  c.globalAlpha = 1;
  const water = c.createLinearGradient(0, WY, 0, H); water.addColorStop(0, 'rgba(30,45,90,0.35)'); water.addColorStop(1, 'rgba(10,15,35,0.9)');
  c.fillStyle = water; c.fillRect(-200, WY, W + 400, 500);
  c.strokeStyle = 'rgba(255,230,210,0.25)'; c.lineWidth = 2;                             // ripples drifting
  for (let k = 0; k < 14; k++) { const y = WY + 20 + k * 22, x = ((k * 211 + t * 30) % (W + 400)) - 200; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 140 + 60 * rnd(k), y); c.stroke(); }
  c.fillStyle = '#1C2230'; c.fillRect(-200, WY - 4, W + 400, 6);
  glow(c, 960, 520, 300, 'rgba(255,220,170,0.4)', lit);
}

// comb-pattern pottery: the pot turns slowly while its herringbone lines are incised from the top down
function sComb(c, u, t) {
  push(c, lerp(1.15, 1.0, ease(u)), 960, 560);
  c.fillStyle = '#0B0807'; c.fillRect(-200, -200, W + 400, H + 400);
  glow(c, 960, 300, 560, 'rgba(255,210,160,0.35)', 1);
  const pot = () => { c.beginPath(); c.moveTo(780, 300); c.quadraticCurveTo(770, 560, 960, 880); c.quadraticCurveTo(1150, 560, 1140, 300); c.closePath(); };
  pot(); const g = c.createLinearGradient(780, 0, 1140, 0);
  g.addColorStop(0, '#4A3624'); g.addColorStop(0.4, '#9A7550'); g.addColorStop(1, '#3A2A1C'); c.fillStyle = g; c.fill();
  c.save(); pot(); c.clip();
  const rows = 9, drawn = clamp(u / 0.75, 0, 1) * rows, spin = t * 22;
  c.strokeStyle = 'rgba(40,26,14,0.85)'; c.lineWidth = 3;
  for (let r = 0; r < rows; r++) {
    const y0 = 315 + r * 58, prog = clamp(drawn - r, 0, 1); if (prog <= 0) break;
    for (let x = 700 + (spin % 24); x < 1220; x += 24) {
      if (x > 700 + 520 * prog) break;
      const d = r % 2 ? 1 : -1; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + d * 14, y0 + 22); c.moveTo(x + d * 14, y0 + 26); c.lineTo(x, y0 + 48); c.stroke();
    }
  }
  const sh = c.createLinearGradient(780, 0, 1140, 0); sh.addColorStop(0, 'rgba(0,0,0,0.45)'); sh.addColorStop(0.4, 'rgba(255,220,180,0.10)'); sh.addColorStop(1, 'rgba(0,0,0,0.55)');
  c.fillStyle = sh; c.fillRect(760, 280, 400, 620); c.restore();
  c.strokeStyle = '#B08A60'; c.lineWidth = 4; c.beginPath(); c.ellipse(960, 300, 180, 18, 0, 0, TAU); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.beginPath(); c.ellipse(960, 900, 120, 14, 0, 0, TAU); c.fill();
  dust(c, t, 40, 400, '#EBD7B8', 0.45);
}

// Silla gold crown: tree-shaped and antler uprights, hundreds of shimmering spangles, jade comma beads
function sGoldCrown(c, u, t) {
  push(c, lerp(1.35, 1.0, ease(u)), 960, lerp(700, 560, ease(u)));
  c.fillStyle = '#060504'; c.fillRect(-200, -200, W + 400, H + 400);
  glow(c, 960, 520, 620, 'rgba(255,200,90,0.35)', 1);
  const GOLD = c.createLinearGradient(0, 200, 0, 820); GOLD.addColorStop(0, '#FBE6A0'); GOLD.addColorStop(0.5, '#D9A441'); GOLD.addColorStop(1, '#8A5A12');
  const spangles = [], beads = [];
  const strip = (x0, y0, x1, y1, w) => { c.strokeStyle = GOLD; c.lineWidth = w; c.lineCap = 'butt'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  // tree-shaped (出) upright: trunk with three pairs of arms bending up
  const tree = (x, s) => {
    strip(x, 760, x, 760 - 420 * s, 26 * s);
    for (let k = 0; k < 3; k++) { const y = 700 - k * 120 * s, a = (70 - k * 8) * s;
      [-1, 1].forEach(d => { strip(x, y, x + d * a, y, 18 * s); strip(x + d * a, y + 9 * s, x + d * a, y - 90 * s, 18 * s);
        spangles.push([x + d * a, y - 30 * s], [x + d * a * 0.5, y - 8 * s]); beads.push([x + d * a, y - 90 * s]); }); }
    beads.push([x, 760 - 420 * s]);
    for (let k = 0; k < 8; k++) spangles.push([x + (k % 2 ? 8 : -8) * s, 740 - k * 50 * s]);
  };
  const antler = (x, d) => { strip(x, 760, x + d * 40, 420, 20); strip(x + d * 20, 590, x + d * 110, 500, 16); strip(x + d * 32, 480, x + d * 120, 400, 14);
    spangles.push([x + d * 70, 540], [x + d * 90, 450], [x + d * 30, 650]); };
  antler(700, -1); antler(1220, 1);
  tree(780, 0.82); tree(1140, 0.82); tree(960, 1.0);
  // headband
  c.fillStyle = GOLD; c.beginPath(); c.moveTo(640, 740); c.quadraticCurveTo(960, 800, 1280, 740); c.lineTo(1280, 790); c.quadraticCurveTo(960, 850, 640, 790); c.closePath(); c.fill();
  c.strokeStyle = '#FBE6A0'; c.lineWidth = 2; c.beginPath(); c.moveTo(640, 752); c.quadraticCurveTo(960, 812, 1280, 752); c.stroke();
  for (let k = 0; k < 14; k++) { const x = 660 + k * 46; spangles.push([x, 798 + 18 * Math.sin((x - 640) / 640 * Math.PI)]); }
  // pendants hanging from both sides
  [[680, -1], [1240, 1]].forEach(([x, d]) => { for (let k = 0; k < 9; k++) spangles.push([x + d * 6 * Math.sin(k), 820 + k * 26]); beads.push([x, 1060]); });
  // spangles: each catches the light at its own moment, swinging gently
  const reveal = smooth(u / 0.35);
  spangles.forEach(([x, y], i) => {
    const sw = 3 * Math.sin(t * 2 + i), shine = 0.5 + 0.5 * Math.sin(t * 3.2 + i * 1.7);
    c.globalAlpha = reveal; c.strokeStyle = '#C9962F'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y - 8); c.lineTo(x + sw, y); c.stroke();
    c.fillStyle = shine > 0.85 ? '#FFF6D0' : '#E8B54A'; c.beginPath(); c.arc(x + sw, y + 7, 7, 0, TAU); c.fill();
    if (shine > 0.92) glow(c, x + sw, y + 7, 26, 'rgba(255,245,200,0.9)', reveal);
  });
  beads.forEach(([x, y], i) => {                                    // comma-shaped jade beads
    c.globalAlpha = reveal; c.save(); c.translate(x + 2 * Math.sin(t * 1.6 + i), y + 18); c.rotate(0.3 * Math.sin(t + i));
    const jg = c.createRadialGradient(-4, -4, 2, 0, 0, 16); jg.addColorStop(0, '#B8F0C8'); jg.addColorStop(1, '#2E8B57');
    c.fillStyle = jg; c.beginPath(); c.arc(0, 0, 13, Math.PI * 0.6, Math.PI * 2.1); c.quadraticCurveTo(10, 22, -4, 26); c.quadraticCurveTo(-12, 12, -8, 8); c.fill(); c.restore();
  });
  c.globalAlpha = 1;
  dust(c, t, 50, 420, '#FBE6A0', 0.5);
}

// horse-and-rider vessel (Silla stoneware): a warrior on horseback, cup behind him, spout at the chest
function sHorseRider(c, u, t) {
  push(c, lerp(1.2, 1.0, ease(u)), 960, 580);
  c.fillStyle = '#07090A'; c.fillRect(-200, -200, W + 400, H + 400);
  glow(c, 960, 380, 560, 'rgba(200,215,220,0.30)', 1);
  glow(c, lerp(700, 1250, (u * 1.1) % 1), 600, 300, 'rgba(210,230,225,0.35)', 1);   // soft light passing behind the vessel
  const G = (x0, x1) => { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#9AA197'); g.addColorStop(0.5, '#6E756B'); g.addColorStop(1, '#3E443D'); return g; };
  const shape = (pts, g) => { c.fillStyle = g; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const p = pts[i]; p.length === 4 ? c.quadraticCurveTo(p[0], p[1], p[2], p[3]) : c.lineTo(p[0], p[1]); } c.closePath(); c.fill(); c.strokeStyle = 'rgba(20,24,20,0.6)'; c.lineWidth = 2.5; c.stroke(); };
  shape([[700, 880], [1220, 880], [1230, 905], [690, 905]], G(690, 1230));                         // base plate
  [[780, 1], [860, 0], [1070, 1], [1150, 0]].forEach(([x]) => shape([[x - 16, 700], [x + 16, 700], [x + 14, 882], [x - 14, 882]], G(x - 16, x + 16)));   // legs
  shape([[740, 620], [800, 560, 960, 560], [1150, 560, 1190, 620], [1200, 700, 1120, 720], [800, 720], [730, 700, 740, 620]], G(730, 1200));   // body
  shape([[1150, 600], [1210, 470], [1250, 440], [1290, 450], [1300, 500], [1230, 560], [1200, 640]], G(1150, 1300));   // neck and head
  c.strokeStyle = '#3E443D'; c.lineWidth = 6; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(1190 + k * 9, 470 + k * 14); c.lineTo(1170 + k * 9, 455 + k * 14); c.stroke(); }   // mane
  shape([[1215, 600], [1260, 590], [1270, 610], [1225, 625]], G(1215, 1270));                        // spout at the chest
  shape([[760, 560], [720, 470], [790, 455], [820, 560]], G(720, 820));                               // funnel cup behind
  c.strokeStyle = 'rgba(20,24,20,0.6)'; c.beginPath(); c.ellipse(755, 462, 36, 9, -0.1, 0, TAU); c.stroke();
  shape([[920, 560], [930, 430], [1010, 430], [1020, 560]], G(920, 1020));                            // rider's body
  shape([[930, 470], [880, 540], [900, 550], [945, 490]], G(880, 945));                               // arm
  c.fillStyle = G(940, 1010); c.beginPath(); c.arc(972, 395, 30, 0, TAU); c.fill(); c.stroke();      // head
  shape([[940, 380], [972, 320], [1004, 380]], G(940, 1004));                                         // pointed cap
  shape([[960, 560], [945, 640], [985, 640], [990, 560]], G(945, 990));                               // leg on the flank
  dust(c, t, 35, 440, '#D8E0DC', 0.4);
}

// Goryeo celadon maebyeong: inlaid cranes fly up through inlaid clouds inside the glaze
function sCeladon(c, u, t) {
  push(c, lerp(1.0, 1.08, ease(u)), 960, 560);
  const bg = c.createRadialGradient(960, 480, 80, 960, 560, 1000); bg.addColorStop(0, '#16302A'); bg.addColorStop(1, '#030807');
  c.fillStyle = bg; c.fillRect(-200, -200, W + 400, H + 400);
  const vase = () => { c.beginPath(); c.moveTo(925, 240); c.lineTo(995, 240); c.lineTo(1000, 290);
    c.bezierCurveTo(1190, 300, 1200, 470, 1110, 640); c.bezierCurveTo(1060, 740, 1040, 840, 1050, 900); c.lineTo(870, 900);
    c.bezierCurveTo(880, 840, 860, 740, 810, 640); c.bezierCurveTo(720, 470, 730, 300, 920, 290); c.closePath(); };
  vase(); const g = c.createLinearGradient(740, 0, 1190, 0);
  g.addColorStop(0, '#3E6B5A'); g.addColorStop(0.35, '#A8CDB6'); g.addColorStop(0.6, '#7FAE96'); g.addColorStop(1, '#2F5546'); c.fillStyle = g; c.fill();
  c.save(); vase(); c.clip();
  // inlay medallions (double circles) with cranes and clouds that move
  const meds = [[960, 470, 120], [960, 740, 95]];
  meds.forEach(([x, y, r]) => { c.strokeStyle = 'rgba(245,250,245,0.85)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(30,40,35,0.7)'; c.beginPath(); c.arc(x, y, r - 8, 0, TAU); c.stroke(); });
  const crane = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#FBFDFB'; c.fillStyle = '#FBFDFB'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-24, 6 - 14 * f); c.quadraticCurveTo(-8, -4, 0, 0); c.quadraticCurveTo(8, -4, 24, 6 - 14 * f); c.stroke();
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -16); c.stroke(); c.fillStyle = '#1E2A24'; c.beginPath(); c.arc(0, -18, 2.5, 0, TAU); c.fill(); c.restore(); };
  const cloud = (x, y, s) => { c.strokeStyle = 'rgba(30,45,38,0.8)'; c.lineWidth = 2.5; c.beginPath();
    for (let q = 0; q <= 26; q++) { const a = q / 26 * TAU * 1.2, rr = 10 * s * (1 - q / 34); c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } c.stroke();
    c.beginPath(); c.moveTo(x + 4 * s, y + 8 * s); c.quadraticCurveTo(x + 20 * s, y + 14 * s, x + 30 * s, y + 6 * s); c.stroke(); };
  for (let k = 0; k < 12; k++) {                                   // cranes rising through the glaze (outside and inside the medallions)
    const ph = ((t * 0.06 + k / 12) % 1), x = 800 + (k * 97) % 320, y = 900 - ph * 680;
    c.globalAlpha = smooth(ph / 0.12) * smooth((1 - ph) / 0.12) * smooth(u / 0.3);
    crane(x + 14 * Math.sin(t * 0.8 + k), y, 1.1, Math.sin(t * 4 + k));
    cloud(x + 60, y + 50, 1);
  }
  c.globalAlpha = 1;
  c.strokeStyle = 'rgba(30,50,40,0.18)'; c.lineWidth = 1;          // fine crackle in the glaze
  for (let k = 0; k < 40; k++) { const x = 760 + rnd(k + 700) * 420, y = 260 + rnd(k + 800) * 640; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 20 * (rnd(k) - 0.5), y + 26 * rnd(k + 9)); c.stroke(); }
  const hl = c.createLinearGradient(820, 0, 900, 0); hl.addColorStop(0, 'rgba(255,255,255,0)'); hl.addColorStop(0.5, 'rgba(255,255,255,0.35)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = hl; c.fillRect(820, 260, 80, 640);
  c.restore();
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.beginPath(); c.ellipse(960, 905, 110, 12, 0, 0, TAU); c.fill();
  dust(c, t, 35, 460, '#CFEFDF', 0.4);
}

// Gyeongcheonsa ten-story marble pagoda in the museum hall, camera tilting up toward the skylight
function sPagoda(c, u, t) {
  const ty = lerp(-260, 220, ease(u));
  c.setTransform(1, 0, 0, 1, 0, ty);
  const wall = c.createLinearGradient(0, -600, 0, H); wall.addColorStop(0, '#2A2C33'); wall.addColorStop(1, '#0E0F12');
  c.fillStyle = wall; c.fillRect(-200, -800, W + 400, H + 1400);
  c.fillStyle = '#C9D3E0'; c.fillRect(560, -560, 800, 40);                                           // skylight
  for (let k = 0; k < 6; k++) { c.globalAlpha = 0.07; c.fillStyle = '#EAF0FA'; c.beginPath(); c.moveTo(580 + k * 130, -520); c.lineTo(640 + k * 130, -520); c.lineTo(760 + k * 90, 960); c.lineTo(620 + k * 90, 960); c.closePath(); c.fill(); }
  c.globalAlpha = 1;
  c.fillStyle = '#17181D'; c.fillRect(-200, 960, W + 400, 400);
  const M = (x0, x1) => { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#9EA3AB'); g.addColorStop(0.45, '#EEF0F2'); g.addColorStop(1, '#7E838C'); return g; };
  let y = 960;
  [[300, 46], [250, 44], [205, 42]].forEach(([hw, h]) => { c.fillStyle = M(960 - hw, 960 + hw); c.fillRect(960 - hw, y - h, hw * 2, h); c.strokeStyle = 'rgba(60,60,70,0.4)'; c.strokeRect(960 - hw, y - h, hw * 2, h); y -= h; });   // three-tier base
  for (let s = 0; s < 10; s++) {
    const hw = s < 3 ? 150 - s * 6 : 112 - (s - 3) * 7, h = s < 3 ? 70 : 48;
    c.fillStyle = M(960 - hw, 960 + hw); c.fillRect(960 - hw, y - h, hw * 2, h);
    c.strokeStyle = 'rgba(70,70,80,0.45)'; c.lineWidth = 2;
    for (let k = 0; k < 3; k++) { const x = 960 - hw + (k + 0.5) * (hw * 2 / 3); c.beginPath(); c.arc(x, y - h * 0.45, h * 0.28, Math.PI, 0); c.lineTo(x + h * 0.28, y - 6); c.lineTo(x - h * 0.28, y - 6); c.closePath(); c.stroke(); }   // carved niches
    y -= h;
    const rw = hw + 34;                                                                              // tiled roof with upturned corners
    c.fillStyle = M(960 - rw, 960 + rw); c.beginPath(); c.moveTo(960 - rw - 10, y - 4); c.quadraticCurveTo(960, y + 10, 960 + rw + 10, y - 4);
    c.lineTo(960 + hw * 0.7, y - 26); c.lineTo(960 - hw * 0.7, y - 26); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,60,70,0.5)'; c.stroke();
    y -= 26;
  }
  c.fillStyle = M(950, 970); c.fillRect(952, y - 60, 16, 60);                                         // finial
  for (let k = 0; k < 6; k++) { const x = 560 + k * 160 + (k > 2 ? 160 : 0); c.fillStyle = '#08090B';   // visitors for scale
    c.beginPath(); c.arc(x, 905, 11, 0, TAU); c.fill(); c.fillRect(x - 10, 916, 20, 44); }
  dust(c, t, 45, 480, '#E6ECF5', 0.4);
}

// the Room of Quiet Contemplation: two pensive bodhisattvas under a ceiling of tiny lights
function sSayu(c, u, t) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  const z = lerp(1.0, 1.18, ease(u));
  c.setTransform(z, 0, 0, z, W / 2 * (1 - z), 620 * (1 - z));
  const wall = c.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, '#120806'); wall.addColorStop(0.6, '#3A1A12'); wall.addColorStop(1, '#1A0A07');
  c.fillStyle = wall; c.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 260; i++) {                                    // ceiling of tiny lights
    const x = rnd(i + 1000) * W, y = 20 + Math.pow(rnd(i + 1100), 1.6) * 320, a = 0.25 + 0.6 * Math.abs(Math.sin(t * 0.8 + i));
    c.fillStyle = `rgba(255,214,160,${(a * smooth(u / 0.4)).toFixed(3)})`; c.fillRect(x, y, 2, 2);
  }
  c.fillStyle = '#24100B'; c.beginPath(); c.ellipse(960, 980, 900, 140, 0, 0, TAU); c.fill();         // gently curved floor
  c.fillStyle = '#4A2318'; c.beginPath(); c.ellipse(960, 900, 520, 46, 0, 0, TAU); c.fill();         // low platform
  const L = statueLayer(), s = L.getContext('2d');
  s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, W, H); drawStatue(s, t);
  [[700, 0.62], [1220, 0.6]].forEach(([x, sc], i) => {
    glow(c, x, 360, 260, 'rgba(255,205,140,0.45)', smooth((u - 0.1 * i) / 0.4));
    c.save(); c.globalAlpha = smooth((u - 0.05 - 0.1 * i) / 0.35);
    c.translate(x, 880); c.scale(sc, sc); c.drawImage(L, -960, -1000); c.restore();
  });
  c.globalAlpha = 1;
  dust(c, t, 40, 500, '#F6D9A0', 0.35);
}
