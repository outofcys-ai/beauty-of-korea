// 6. golden dragon over a moonlit sea of cloud (after the user's reference clip).
// Rendered in 3D with three.js into its own WebGL canvas, then composited into the 2D frame.
// Still a pure function of time: every frame rebuilds the pose from (u, t).
let G3 = null;

function g3cloudTex(seed) {
  // one cumulus puff: dense bumpy dome, moonlit on top, blue-grey underneath
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d');
  for (let i = 0; i < 26; i++) {
    const a = Math.PI + rnd(seed + i) * Math.PI, d = 30 + rnd(seed + i + 50) * 60;
    const cx = 128 + Math.cos(a) * d * 1.3, cy = 165 + Math.sin(a) * d * 0.75, r = 22 + rnd(seed + i + 7) * 34;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.6, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  }
  const g = x.createRadialGradient(128, 175, 10, 128, 175, 110);
  g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.7, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 60, 256, 196);
  x.globalCompositeOperation = 'source-atop';
  const sh = x.createLinearGradient(0, 80, 0, 230); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.5, 'rgba(160,170,198,0.45)'); sh.addColorStop(1, 'rgba(96,106,138,0.85)');
  x.fillStyle = sh; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; return t;
}

function g3scaleTex() {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const x = cv.getContext('2d');
  x.fillStyle = '#6E3509'; x.fillRect(0, 0, 512, 256);
  const cols = 12, cw = 512 / cols, ch = 64;
  for (let j = -1; j <= 9; j++) for (let k = -1; k <= cols; k++) {
    const cx = k * cw + (j % 2 ? cw / 2 : 0), cy = j * ch / 2;
    const g = x.createRadialGradient(cx, cy - 6, 2, cx, cy, cw * 0.55);
    g.addColorStop(0, '#FFD873'); g.addColorStop(0.55, '#E89C2E'); g.addColorStop(1, '#A85A14');
    x.fillStyle = g; x.beginPath();
    x.moveTo(cx, cy - ch / 2 + 3); x.lineTo(cx + cw / 2 - 3, cy); x.lineTo(cx, cy + ch / 2 - 3); x.lineTo(cx - cw / 2 + 3, cy); x.closePath(); x.fill();
  }
  // pale ventral plates down the belly (u = 0.5)
  x.fillStyle = '#F6DFA0'; x.fillRect(222, 0, 68, 256);
  x.strokeStyle = '#B98A3A'; x.lineWidth = 3;
  for (let y = 0; y < 256; y += 21.333) { x.beginPath(); x.moveTo(222, y); x.quadraticCurveTo(256, y + 9, 290, y); x.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
}

function g3init() {
  THREE.ColorManagement.legacyMode = false;
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(W, H, false); R.setClearColor(0x000000, 0);
  R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.2;
  const S = new THREE.Scene();
  S.fog = new THREE.Fog(0xA9B3CA, 1800, 6400);
  const cam = new THREE.PerspectiveCamera(38, W / H, 5, 9000);
  S.add(new THREE.HemisphereLight(0xB8C6EE, 0x39364A, 0.55));
  const moon = new THREE.DirectionalLight(0xE6ECFF, 1.6); moon.position.set(-300, 220, -2000); S.add(moon);
  const key = new THREE.DirectionalLight(0xFFF2DA, 1.3); key.position.set(-700, 600, 900); S.add(key);
  const rim = new THREE.DirectionalLight(0xFFC27A, 1.2); rim.position.set(600, 500, -900); S.add(rim);

  // body tube: rings of vertices rewritten every frame
  const M = 190, K = 28, L = 1550;
  const rad = s => lerp(68, 33, Math.pow(s, 0.85)) * (1 + 0.28 * smooth((s - 0.92) / 0.08));
  const pos = new Float32Array((M + 1) * (K + 1) * 3), uv = new Float32Array((M + 1) * (K + 1) * 2), idx = [];
  let v = 0;
  for (let i = 0; i <= M; i++) {
    if (i > 0) v += (L / M) / (rad(i / M) * 0.85);
    for (let k = 0; k <= K; k++) { const o = i * (K + 1) + k; uv[o * 2] = k / K; uv[o * 2 + 1] = v; }
  }
  for (let i = 0; i < M; i++) for (let k = 0; k < K; k++) { const a = i * (K + 1) + k, b = a + K + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const stex = g3scaleTex();
  const gold = new THREE.MeshStandardMaterial({ map: stex, bumpMap: stex, bumpScale: 2.5, roughness: 0.38, metalness: 0.5, side: THREE.DoubleSide });
  const body = new THREE.Mesh(geo, gold); body.frustumCulled = false; S.add(body);

  // saw-tooth dorsal crest
  const bladeG = new THREE.ConeGeometry(1, 1, 4); bladeG.translate(0, 0.5, 0);
  const crestM = new THREE.MeshStandardMaterial({ color: 0xF6C55A, roughness: 0.35, metalness: 0.45 });
  const NC = Math.floor((M - 12) / 2);
  const crest = new THREE.InstancedMesh(bladeG, crestM, NC); crest.frustumCulled = false; S.add(crest);

  // head, built in unit space: +x forward, +y top of the head, +z side
  const head = new THREE.Group(); S.add(head);
  const hGold = new THREE.MeshStandardMaterial({ color: 0xEDB048, roughness: 0.36, metalness: 0.5 });
  const hPale = new THREE.MeshStandardMaterial({ color: 0xFBE6B2, roughness: 0.45, metalness: 0.25 });
  const add = (g, m) => { const me = new THREE.Mesh(g, m); head.add(me); return me; };
  add(new THREE.SphereGeometry(1, 28, 18).scale(1.45, 0.82, 0.95).translate(-0.05, 0.12, 0), hGold);
  add(new THREE.CylinderGeometry(0.5, 0.8, 1.95, 18).scale(0.62, 1, 1.05).rotateZ(-Math.PI / 2).translate(1.35, 0.08, 0), hGold);
  add(new THREE.CylinderGeometry(0.32, 0.55, 1.65, 14).scale(0.4, 1, 1.15).rotateZ(-Math.PI / 2 - 0.38).translate(1.05, -0.6, 0), hGold);
  add(new THREE.SphereGeometry(1, 16, 10).scale(0.95, 0.22, 0.42).translate(1.0, -0.33, 0), new THREE.MeshStandardMaterial({ color: 0x5A1010, roughness: 0.8 }));
  const toothM = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.3 });
  for (let q = 0; q < 6; q++) for (const zs of [-1, 1]) {
    add(new THREE.ConeGeometry(0.06, 0.24, 6).rotateZ(Math.PI).translate(0.95 + q * 0.22, -0.22, zs * (0.36 - q * 0.03)), toothM);
    if (q < 4) add(new THREE.ConeGeometry(0.05, 0.18, 6).translate(0.85 + q * 0.22, -0.52 - q * 0.08, zs * 0.22), toothM);
  }
  const eyeM = new THREE.MeshStandardMaterial({ color: 0x140400, roughness: 0.08, metalness: 0.2 });
  for (const zs of [-1, 1]) {
    add(new THREE.SphereGeometry(0.2, 14, 10).translate(0.95, 0.36, zs * 0.6), eyeM);
    add(new THREE.CylinderGeometry(0.1, 0.13, 0.75, 10).rotateZ(-Math.PI / 2 + 0.25).translate(0.95, 0.6, zs * 0.55), hPale);
    add(new THREE.SphereGeometry(0.14, 10, 8).translate(2.2, 0.2, zs * 0.25), hGold);
  }
  const spike = (len, w, m) => new THREE.Mesh(new THREE.ConeGeometry(w, len, 4).translate(0, len / 2, 0).scale(1, 1, 0.3), m);
  const yAx = new THREE.Vector3(0, 1, 0);
  const place = (me, x, y, z, dx, dy, dz) => { me.position.set(x, y, z); me.quaternion.setFromUnitVectors(yAx, new THREE.Vector3(dx, dy, dz).normalize()); head.add(me); };
  // horns sweeping back
  for (const zs of [-1, 1]) place(new THREE.Mesh(new THREE.ConeGeometry(0.15, 2.4, 10).translate(0, 1.2, 0), hPale), -0.1, 0.75, zs * 0.38, -0.8, 0.62, zs * 0.18);
  // fan of mane blades round the back of the skull
  for (let k = 0; k < 24; k++) {
    const a = (80 + k * 7) * Math.PI / 180, zs = (k % 3 - 1) * 0.6, len = 1.4 + 1.0 * rnd(k + 300);
    place(spike(len, 0.3, k % 3 ? hGold : hPale), -0.35, 0.2, zs, Math.cos(a), Math.sin(a), zs * 0.5);
  }
  // cheek spikes
  for (const zs of [-1, 1]) for (let k = 0; k < 3; k++) place(spike(0.9 - k * 0.15, 0.18, hGold), 0.3 - k * 0.25, -0.35, zs * 0.75, -0.7, -0.3 - k * 0.2, zs * 0.6);
  // whiskers are rebuilt each frame
  const whM = new THREE.MeshStandardMaterial({ color: 0xFFF0C8, roughness: 0.5 });
  const wh = [new THREE.Mesh(new THREE.BufferGeometry(), whM), new THREE.Mesh(new THREE.BufferGeometry(), whM)];
  wh.forEach(m => head.add(m));

  // sea of cloud: a soft billowy surface (value-noise fbm) plus a few loose puffs drifting over it
  const vn = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const h = (a, b) => rnd(a * 157 + b * 311 + 17);
    const sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf);
    return lerp(lerp(h(xi, yi), h(xi + 1, yi), sx), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), sx), sy);
  };
  const billow = (x, z) => {
    let a = 0, amp = 1, f = 1 / 560, sum = 0;
    for (let o = 0; o < 4; o++) { const n = vn(x * f + o * 13.1, z * f - o * 7.7); a += amp * (1 - Math.pow(1 - n, 2)); sum += amp; amp *= 0.48; f *= 2.15; }
    return a / sum;
  };
  const sea = new THREE.PlaneGeometry(9000, 8200, 300, 260); sea.rotateX(-Math.PI / 2); sea.translate(0, 0, -2900);
  const sp0 = sea.attributes.position;
  for (let i = 0; i < sp0.count; i++) { const x = sp0.getX(i), z = sp0.getZ(i); sp0.setY(i, Math.pow(billow(x, z), 1.6) * 230 - 110); }
  sea.computeVertexNormals();
  const seaMesh = new THREE.Mesh(sea, new THREE.MeshStandardMaterial({ color: 0xC9CFDC, roughness: 1, metalness: 0 }));
  S.add(seaMesh);
  const ctex = [g3cloudTex(11), g3cloudTex(57), g3cloudTex(203)];
  const cmat = ctex.map(tx => new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: 0.3, depthWrite: false, fog: true }));
  const clouds = [];
  for (let i = 0; i < 70; i++) {
    const sp = new THREE.Sprite(cmat[i % 3]);
    const z = 600 - rnd(i + 1) * 3800, sz = 320 + rnd(i + 3) * 380;
    sp.scale.set(sz, sz * 0.7, 1);
    sp.userData = { x0: (rnd(i) * 2 - 1) * 1800, y: 10 + rnd(i + 2) * 30, z, sp: 12 + rnd(i + 5) * 14 };
    S.add(sp); clouds.push(sp);
  }
  // puffs churned up where the body breaks the cloud surface
  const churn = [];
  for (let i = 0; i < 9; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ctex[i % 3], transparent: true, opacity: 0.85, depthWrite: false, fog: true })); S.add(sp); churn.push(sp); }
  G3 = { R, S, cam, M, K, L, rad, geo, pos, crest, NC, head, wh, clouds, seaMesh, churn };
}

function sDragonSilk3D(c, u, t) {
  if (!G3) g3init();
  const { R, S, cam, M, K, L, rad, geo, pos, crest, NC, head, wh, clouds, seaMesh, churn } = G3;
  seaMesh.position.x = t * 14 - 400;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  cam.position.set(0, lerp(115, 150, u), lerp(1050, 980, u));
  cam.lookAt(0, lerp(250, 340, ease(u)), -400);
  cam.updateMatrixWorld();

  // spine: integrate curvature in the x-y plane (sway waves running up the body, then the neck arcing over),
  // with a gentle depth wave and the upper body leaning towards the camera as it arcs
  const rise = ease(clamp(u / 0.62, 0, 1)), bend = ease(clamp((u - 0.38) / 0.55, 0, 1)), ds = L / M;
  const P = [], TH = [];
  let x = 0, y = 0, th = Math.PI / 2 - 0.1;
  for (let i = 0; i <= M; i++) {
    const s = i / M;
    if (i > 0) {
      th += (3.0 * Math.sin(TAU * (1.0 * s - 0.3 * t)) * (0.4 + 0.6 * s) * (1 - 0.7 * bend * s) + 8.0 * bend * smooth((s - 0.45) / 0.55)) / M;
      x += Math.cos(th) * ds; y += Math.sin(th) * ds;
    }
    P.push(V(x, y, 280 * bend * smooth((s - 0.4) / 0.6) + 45 * Math.sin(TAU * (0.7 * s - 0.22 * t)))); TH.push(th);
  }
  let top = -1e9, topX = 0; P.forEach(p => { if (p.y > top) { top = p.y; topX = p.x; } });
  const off = V(lerp(150, 40, bend) - topX, lerp(95, 500, rise) - top, -380);
  P.forEach(p => p.add(off));

  // frames: back = outside of the bend, side = T x back
  const T = [], B = [], Sd = [];
  for (let i = 0; i <= M; i++) {
    const tg = P[Math.min(M, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize();
    const b = V(Math.sin(TH[i]), -Math.cos(TH[i]), 0); b.sub(tg.clone().multiplyScalar(b.dot(tg))).normalize();
    T.push(tg); B.push(b); Sd.push(tg.clone().cross(b));
  }
  for (let i = 0; i <= M; i++) {
    const r = rad(i / M);
    for (let k = 0; k <= K; k++) {
      const f = k / K * TAU, o = (i * (K + 1) + k) * 3, cf = Math.cos(f) * r, sf = Math.sin(f) * r;
      pos[o] = P[i].x + B[i].x * cf + Sd[i].x * sf; pos[o + 1] = P[i].y + B[i].y * cf + Sd[i].y * sf; pos[o + 2] = P[i].z + B[i].z * cf + Sd[i].z * sf;
    }
  }
  geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();

  const m4 = new THREE.Matrix4();
  for (let n = 0; n < NC; n++) {
    const i = 4 + n * 2, r = rad(i / M), sw = 0.55, fl = 1 + 0.12 * Math.sin(t * 3 + n * 0.6);
    const ax = T[i].clone().multiplyScalar(Math.cos(sw)).add(B[i].clone().multiplyScalar(Math.sin(sw))).multiplyScalar(r * 0.3);
    const ay = B[i].clone().multiplyScalar(Math.cos(sw)).sub(T[i].clone().multiplyScalar(Math.sin(sw))).multiplyScalar(r * 0.8 * fl);
    const az = Sd[i].clone().multiplyScalar(r * 0.09);
    m4.makeBasis(ax, ay, az); m4.setPosition(P[i].clone().add(B[i].clone().multiplyScalar(r * 0.8)));
    crest.setMatrixAt(n, m4);
  }
  crest.instanceMatrix.needsUpdate = true;

  // head on the end of the neck
  const hs = rad(1) * 1.3, Tn = T[M - 1];
  head.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Tn, B[M - 1], Sd[M - 1]));
  head.position.copy(P[M]).add(Tn.clone().multiplyScalar(hs * 0.15));
  head.scale.setScalar(hs);
  wh.forEach((m, j) => {
    const zs = j ? 1 : -1, w = Math.sin(t * 2.2 + j);
    const cv = new THREE.CatmullRomCurve3([V(2.2, 0.15, zs * 0.3), V(2.6, -0.4, zs * (0.7 + 0.2 * w)), V(1.6, -1.6 + 0.3 * w, zs * 1.4), V(0.2, -2.6, zs * (1.8 + 0.3 * w)), V(-1.4, -3.0 + 0.5 * w, zs * 2.2)]);
    m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(cv, 40, 0.04, 6, false);
  });

  clouds.forEach(sp => {
    const d = sp.userData, span = 3600;
    sp.position.set(((d.x0 + t * d.sp + span * 10) % span) - span / 2, d.y, d.z);
  });
  let ci = 0; while (ci < M && P[ci].y < 20) ci++;
  churn.forEach((sp, j) => {
    const a = j / churn.length * TAU + t * 0.3, rr = 70 + 40 * rnd(j + 600), sz = 190 + 90 * rnd(j + 610) + 20 * Math.sin(t * 1.5 + j);
    sp.position.set(P[ci].x + Math.cos(a) * rr, 25 + 20 * rnd(j + 620), P[ci].z + Math.sin(a) * rr * 0.8); sp.scale.set(sz, sz * 0.7, 1);
  });
  R.render(S, cam);

  // 2D: night sky, stars, moon and a skein of cranes behind the 3D layer
  c.setTransform(1, 0, 0, 1, 0, 0);
  const hz = V(0, 0, -6000).project(cam), hy = (1 - hz.y) / 2 * H;
  const sky = c.createLinearGradient(0, 0, 0, hy); sky.addColorStop(0, '#1C2747'); sky.addColorStop(0.6, '#4A5A80'); sky.addColorStop(1, '#A9B3C9');
  c.fillStyle = sky; c.fillRect(0, 0, W, H);
  c.fillStyle = '#C4CBDB'; c.fillRect(0, hy, W, H - hy);
  for (let i = 0; i < 160; i++) {
    const sx = rnd(i + 700) * W, sy = rnd(i + 800) * hy * 0.9;
    c.globalAlpha = (0.35 + 0.65 * Math.abs(Math.sin(t * 1.5 + i))) * (1 - sy / hy) * 0.9;
    c.fillStyle = '#FFFFFF'; c.fillRect(sx, sy, 1.6 + rnd(i + 900) * 1.6, 1.6 + rnd(i + 900) * 1.6);
  }
  c.globalAlpha = 1;
  const mx = 860, my = 300;
  const halo = c.createRadialGradient(mx, my, 40, mx, my, 520);
  halo.addColorStop(0, 'rgba(235,240,255,0.55)'); halo.addColorStop(0.35, 'rgba(200,212,240,0.18)'); halo.addColorStop(1, 'rgba(200,212,240,0)');
  c.fillStyle = halo; c.fillRect(mx - 520, my - 520, 1040, 1040);
  const disk = c.createRadialGradient(mx - 14, my - 14, 4, mx, my, 62);
  disk.addColorStop(0, '#FFFFFF'); disk.addColorStop(1, '#E4E8F2');
  c.fillStyle = disk; c.beginPath(); c.arc(mx, my, 62, 0, TAU); c.fill();
  const fx = lerp(560, 1120, u), fy = lerp(330, 270, u);
  [[0, 0], [-46, -26], [-46, 26], [-92, -50], [-92, 48], [-138, -72], [-140, 70]].forEach(([ox, oy], j) => {
    const bx = fx + ox + 6 * Math.sin(t * 1.3 + j), by = fy + oy + 5 * Math.sin(t * 1.7 + j * 2), f = Math.sin(t * 7 + j * 1.3);
    c.save(); c.translate(bx, by); c.fillStyle = '#1E2336'; c.strokeStyle = '#1E2336'; c.lineCap = 'round';
    c.beginPath(); c.ellipse(0, 0, 11, 3.5, -0.08, 0, TAU); c.fill();
    c.lineWidth = 2; c.beginPath(); c.moveTo(9, -1); c.lineTo(22, -3); c.stroke();
    c.beginPath(); c.moveTo(-4, -1); c.lineTo(-10, -2 - 15 * f); c.lineTo(5, -1); c.fill();
    c.beginPath(); c.moveTo(-4, 1); c.lineTo(-6, 2 + 9 * f); c.lineTo(4, 1); c.fill();
    c.restore();
  });
  c.drawImage(R.domElement, 0, 0, W, H);
  // the shot opens in drifting mist that clears as the dragon rises
  const mist = 0.6 * (1 - smooth(u / 0.32));
  if (mist > 0) { c.fillStyle = 'rgba(214,206,196,' + mist + ')'; c.fillRect(0, 0, W, H); }
}

// use the 3D version where WebGL works; otherwise keep the 2D dragon on red silk
{
  const i = SCENES.indexOf(sDragonSilk);
  if (i >= 0) SCENES[i] = function (c, u, t) {
    try { return sDragonSilk3D(c, u, t); } catch (e) { console.warn('3D dragon unavailable', e); SCENES[i] = sDragonSilk; return sDragonSilk(c, u, t); }
  };
}
