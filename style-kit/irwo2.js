// Irworobongdo, redesigned after the real folding screen: symmetric five peaks with striated rock texture,
// white moon / red sun, red pines on both sides, two striped waterfalls, foam line, green wave scales, blue band.
function sIrwo2(c, u, t) {
  const z = lerp(1.06, 1.0, ease(u));
  c.setTransform(z, 0, 0, z, W / 2 * (1 - z), 600 * (1 - z));
  const BLUE = '#2234A8', OUT = '#25329A', G1 = '#5CC48E', G2 = '#2F9A6A', G3 = '#1F7553';
  c.fillStyle = BLUE; c.fillRect(-200, -200, W + 400, H + 400);
  // sun and moon
  const sm = spring((u - 0.02) / 0.5), pulse = 1 + 0.04 * Math.sin(t * 1.5);
  glow(c, 560, 125, 150 * pulse, 'rgba(255,255,240,0.45)', sm); glow(c, 1360, 125, 150 * pulse, 'rgba(255,90,60,0.5)', sm);
  c.fillStyle = '#F4F2EC'; c.beginPath(); c.arc(560, 125, 58 * sm, 0, TAU); c.fill();
  c.fillStyle = '#E3342B'; c.beginPath(); c.arc(1360, 125, 58 * sm, 0, TAU); c.fill();

  // one rock "finger": a tall rounded lump outlined in blue, with a thin white inner line
  const finger = (x, y, w, h) => {
    const g = c.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, G1); g.addColorStop(1, G2);
    c.fillStyle = g; c.beginPath(); c.moveTo(x - w / 2, y);
    c.bezierCurveTo(x - w / 2, y - h * 0.75, x - w * 0.3, y - h, x, y - h);
    c.bezierCurveTo(x + w * 0.3, y - h, x + w / 2, y - h * 0.75, x + w / 2, y); c.closePath(); c.fill();
    c.strokeStyle = OUT; c.lineWidth = 3.5; c.stroke();
    c.strokeStyle = 'rgba(235,250,240,0.75)'; c.lineWidth = 1.6; c.beginPath();
    c.moveTo(x - w * 0.32, y - 4); c.bezierCurveTo(x - w * 0.32, y - h * 0.65, x - w * 0.18, y - h * 0.86, x, y - h * 0.86); c.stroke();
  };
  // a peak: a rounded dome silhouette outlined in blue, filled with rows of rock fingers clipped to it
  const dome = (px, top, base, hw) => { c.beginPath(); c.moveTo(px - hw, base);
    c.bezierCurveTo(px - hw * 0.8, base - (base - top) * 0.7, px - hw * 0.35, top, px, top);
    c.bezierCurveTo(px + hw * 0.35, top, px + hw * 0.8, base - (base - top) * 0.7, px + hw, base); c.closePath(); };
  const peak = (px, top, base, hw, seed, order) => {
    const rise = outExp((u - 0.06 * order) / 0.55);   // no overshoot, so the base never lifts above the water if (rise <= 0) return;
    c.save(); c.translate(0, (1 - rise) * (base - top + 40));
    dome(px, top, base, hw); c.fillStyle = G3; c.fill();
    c.save(); dome(px, top, base, hw); c.clip();
    const rows = 8;
    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1), y = lerp(top + 70, base + 40, v), half = hw * 1.05;
      const n = Math.max(2, Math.round(half * 2 / 44));
      for (let i = 0; i < n; i++) {
        const x = px - half + (i + 0.5 + (r % 2) * 0.5) * (half * 2 / n), h = lerp(105, 145, rnd(seed + r * 13 + i));
        finger(x, y, half * 2 / n + 14, h);
      }
    }
    c.restore();
    dome(px, top, base, hw); c.strokeStyle = OUT; c.lineWidth = 6; c.stroke();
    c.restore();
  };
  // back to front: outer peaks, flanking peaks, centre peak, then foothills
  c.save(); c.beginPath(); c.rect(-200, -400, W + 400, 1060); c.clip();   // peaks rise from behind the water line
  peak(470, 220, 660, 210, 10, 2); peak(1450, 220, 660, 210, 20, 2);
  peak(720, 140, 660, 230, 30, 1); peak(1200, 140, 660, 230, 40, 1);
  peak(960, 60, 660, 250, 50, 0);
  c.restore();
  const fh = smooth((u - 0.25) / 0.3);
  for (let i = 0; i < 22; i++) finger(300 + i * 62, 650, 80, (90 + 40 * rnd(i + 60)) * fh);   // low foothills along the water

  // waterfalls pouring over cliff ledges on the inner side of each pine
  [[430, 1], [1490, -1]].forEach(([x, dir]) => {
    c.fillStyle = G2; c.beginPath(); c.moveTo(x - 70, 470); c.quadraticCurveTo(x, 420, x + 70, 470); c.lineTo(x + 70, 520); c.lineTo(x - 70, 520); c.closePath(); c.fill();
    c.strokeStyle = OUT; c.lineWidth = 3.5; c.stroke();
    c.fillStyle = '#FFFFFF'; c.beginPath();
    c.moveTo(x - 34, 468); c.quadraticCurveTo(x - 30 - dir * 20, 440, x + 30, 452); c.lineTo(x + 34, 470);
    const wfy = lerp(470, 660, smooth((u - 0.3) / 0.25));
    c.lineTo(x + 34 + 6 * (wfy - 470) / 190, wfy); c.lineTo(x - 34 - 6 * (wfy - 470) / 190, wfy); c.closePath(); c.fill();
    c.strokeStyle = '#3B52C8'; c.lineWidth = 4; c.setLineDash([46, 14]); c.lineDashOffset = -t * 90;
    for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x + k * 13, 468); c.lineTo(x + k * (13 + 2 * (wfy - 470) / 190), wfy); c.stroke(); }
    c.setLineDash([]);
  });

  // water: foam crest, green wave scales, white spray clusters
  const WY = 660;
  c.fillStyle = '#2E5E4C'; c.fillRect(0, WY, W, 200);
  for (let row = 0; row < 6; row++) {
    const y = WY + 30 + row * 30, off = (row % 2) * 45 + ((t * (row % 2 ? 14 : -10)) % 90);
    for (let x = -90 + off; x < W + 90; x += 90) {
      c.fillStyle = row % 2 ? '#2B5847' : '#336A54'; c.beginPath(); c.arc(x, y + 30, 45, Math.PI, TAU); c.fill();
      c.strokeStyle = '#9ED8B4'; c.lineWidth = 2;
      for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(x, y + 30, 45 - k * 11, Math.PI, TAU); c.stroke(); }
    }
  }
  c.fillStyle = '#FFFFFF';                                   // foam crest where the land meets the water
  for (let x = 0; x < W; x += 26) { const y = WY + 4 * Math.sin(x / 40 + t); c.beginPath(); c.arc(x, y, 14, Math.PI, TAU); c.fill(); c.beginPath(); c.arc(x + 13, y + 8, 9, 0, TAU); c.fill(); }
  [480, 800, 1120, 1440].forEach((x, j) => {                 // spray clusters swell and settle
    const sw = 0.85 + 0.2 * Math.sin(t * 1.6 + j * 1.3);
    for (let k = 0; k < 9; k++) { const a = Math.PI + k * Math.PI / 8; c.beginPath(); c.arc(x + Math.cos(a) * 46 * sw, 790 + Math.sin(a) * 22 * sw, 9 * sw, 0, TAU); c.fill(); }
    c.beginPath(); c.ellipse(x, 800, 44 * sw, 16, 0, 0, TAU); c.fill();
  });

  // red pines framing both sides
  const pine = (x, dir) => {
    c.save(); c.translate(x, 900); c.rotate(dir * 0.012 * Math.sin(t * 0.9)); c.translate(0, -900); c.scale(dir, 1);
    c.strokeStyle = '#7A1A10'; c.lineWidth = 34; c.lineCap = 'round';
    c.beginPath(); c.moveTo(60, 900); c.bezierCurveTo(10, 700, 110, 420, 70, 110); c.stroke();
    c.strokeStyle = '#E2482B'; c.lineWidth = 26; c.stroke();
    c.strokeStyle = '#E2482B'; c.lineWidth = 12;
    [[90, 520, 210, 420], [80, 330, 200, 250], [75, 200, -10, 140], [95, 640, 220, 600]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + d) / 2, b - 40, d, e); c.stroke(); });
    const clump = (cx, cy, r) => {
      c.fillStyle = '#245E35'; c.beginPath(); c.ellipse(cx, cy, r, r * 0.55, 0, 0, TAU); c.fill();
      c.strokeStyle = '#163F22'; c.lineWidth = 3; c.stroke();
      c.fillStyle = '#4E9A54'; for (let k = 0; k < 10; k++) { c.beginPath(); c.arc(cx + (rnd(cx + k) - 0.5) * r * 1.5, cy + (rnd(cy + k) - 0.5) * r * 0.7, 6, 0, TAU); c.fill(); }
      c.fillStyle = '#E2482B'; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(cx + (rnd(cx * 3 + k) - 0.5) * r * 1.4, cy + (rnd(cy * 3 + k) - 0.5) * r * 0.6, 4, 0, TAU); c.fill(); }
    };
    [[70, 110, 100], [-10, 170, 75], [160, 250, 80], [170, 400, 75], [20, 310, 80], [10, 480, 70]].forEach(([a, b, r]) => clump(a, b, r));
    c.restore();
  };
  pine(70, 1); pine(1850, -1);

  // blue band at the bottom (subtitles sit on it)
  c.fillStyle = '#2438B8'; c.fillRect(0, 860, W, 220);
  c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(0, 860, W, 6);
}
