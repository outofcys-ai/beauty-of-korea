// Night soundtrack written in code with Web Audio (OfflineAudioContext), returned as base64 WAV.
function midi(n) { return 440 * Math.pow(2, (n - 69) / 12); }

function toWavB64(buf) {
  const ch = buf.numberOfChannels, sr = buf.sampleRate, n = buf.length;
  const data = new Int16Array(n * ch);
  for (let c = 0; c < ch; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < n; i++) {
      const v = Math.max(-1, Math.min(1, d[i]));
      data[i * ch + c] = v < 0 ? v * 0x8000 : v * 0x7fff;
    }
  }
  const bytes = new Uint8Array(44 + data.byteLength);
  const dv = new DataView(bytes.buffer);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); dv.setUint32(4, 36 + data.byteLength, true); w(8, 'WAVE');
  w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true);
  dv.setUint16(22, ch, true); dv.setUint32(24, sr, true);
  dv.setUint32(28, sr * ch * 2, true); dv.setUint16(32, ch * 2, true); dv.setUint16(34, 16, true);
  w(36, 'data'); dv.setUint32(40, data.byteLength, true);
  bytes.set(new Uint8Array(data.buffer), 44);
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

// gayageum-like pluck by Karplus-Strong, rendered sample by sample
function pluckBuffer(ac, f, dur, seed) {
  const SR = ac.sampleRate, n = Math.floor(dur * SR), buf = ac.createBuffer(1, n, SR), d = buf.getChannelData(0);
  const P = Math.max(2, Math.round(SR / f)), ring = new Float32Array(P);
  let s = seed;
  for (let i = 0; i < P; i++) { s = (s * 16807) % 2147483647; ring[i] = (s / 2147483647) * 2 - 1; }
  let idx = 0, last = 0;
  for (let i = 0; i < n; i++) {
    const v = ring[idx], nx = ring[(idx + 1) % P];
    const out = 0.996 * 0.5 * (v + nx);
    ring[idx] = out; idx = (idx + 1) % P;
    last = 0.7 * last + 0.3 * v; d[i] = last;
  }
  return buf;
}
async function renderSoundtrack(opts) {
  const MUSIC = !(opts && opts.sfxOnly);
  const SR = 44100, N = Math.ceil(DUR * SR);
  const ac = new OfflineAudioContext(2, N, SR);
  const out = ac.createGain(); out.gain.value = 0.85; out.connect(ac.destination);
  // reverb: a decaying noise impulse
  const ir = ac.createBuffer(2, 3 * SR, SR);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); }
  const rev = ac.createConvolver(); rev.buffer = ir; const rg = ac.createGain(); rg.gain.value = 0.35; rev.connect(rg).connect(out);
  const bus = ac.createGain(); bus.connect(out); bus.connect(rev);
  // low drone
  if (MUSIC) [38, 45].forEach(n => { const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = midi(n);
    const g = ac.createGain(); g.gain.setValueAtTime(0, 0); g.gain.linearRampToValueAtTime(0.05, 2); g.gain.setValueAtTime(0.05, 27); g.gain.linearRampToValueAtTime(0, 30);
    o.connect(g).connect(bus); o.start(0); o.stop(30); });
  // gayageum line in a pentatonic mode (D E G A B)
  const SCALE = [62, 64, 67, 69, 71, 74, 76, 79];
  const MEL = [[0.7, 2], [1.4, 4], [2.1, 3], [3.0, 5], [4.1, 4], [4.6, 5], [5.3, 7], [6.2, 6], [7.2, 3], [7.9, 4], [8.8, 2],
    [10.3, 5], [10.8, 6], [11.5, 7], [12.4, 5], [13.5, 4], [14.0, 5], [14.6, 6], [15.6, 4], [20.0, 2], [20.6, 3], [21.3, 5],
    [22.2, 4], [23.7, 7], [24.3, 6], [25.0, 5], [25.8, 4], [27.4, 2], [28.1, 4], [28.8, 0]];
  if (MUSIC) MEL.forEach(([t, k], i) => {
    const s = ac.createBufferSource(); s.buffer = pluckBuffer(ac, midi(SCALE[k]), 2.5, 1234 + i * 77);
    const g = ac.createGain(); g.gain.value = 0.32; s.connect(g).connect(bus); s.start(t);
    if (i % 3 === 0) { const s2 = ac.createBufferSource(); s2.buffer = pluckBuffer(ac, midi(SCALE[k] - 12), 2.5, 999 + i); const g2 = ac.createGain(); g2.gain.value = 0.22; s2.connect(g2).connect(bus); s2.start(t + 0.02); }
  });
  // daegeum-like breathy flute: sine with vibrato plus filtered breath
  const flute = (t0, t1, n) => {
    const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = midi(n);
    const lfo = ac.createOscillator(); lfo.frequency.value = 5; const lg = ac.createGain(); lg.gain.setValueAtTime(0, t0); lg.gain.linearRampToValueAtTime(midi(n) * 0.012, t1);
    lfo.connect(lg).connect(o.frequency);
    const g = ac.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.06, t0 + 0.6); g.gain.setValueAtTime(0.06, t1 - 0.6); g.gain.linearRampToValueAtTime(0, t1);
    o.connect(g).connect(bus); o.start(t0); lfo.start(t0); o.stop(t1); lfo.stop(t1);
  };
  if (MUSIC) flute(3.9, 7.0, 74);
  if (MUSIC) { flute(7.0, 10.2, 71); flute(13.4, 16.6, 76); flute(23.6, 27.2, 79); flute(27.2, 30, 74); }
  // buk drum on every cut
  const drum = (t, v) => {
    const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.35);
    const g = ac.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    o.connect(g).connect(bus); o.start(t); o.stop(t + 0.9);
  };
  // all drums removed at the user's request
  // temple bell: the supplied recording, in a large reverberant space, faded out before the next scene
  if (typeof BELL_B64 !== 'undefined' && BELL_HIT >= 0) {           // bell scene
    const bb = await ac.decodeAudioData(Uint8Array.from(atob(BELL_B64), ch => ch.charCodeAt(0)).buffer);
    const ir2 = ac.createBuffer(2, Math.floor(4.5 * SR), SR);
    for (let c = 0; c < 2; c++) { const d = ir2.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.4) * (i < SR * 0.02 ? i / (SR * 0.02) : 1); }
    const hall = ac.createConvolver(); hall.buffer = ir2;
    const env = ac.createGain();                               // volume + fade applies to dry and reverb together
    env.gain.setValueAtTime(BELL_VOL, 0); env.gain.setValueAtTime(BELL_VOL, BELL_FADE[0]);
    env.gain.linearRampToValueAtTime(0, BELL_FADE[1]); env.connect(out);
    const dry = ac.createGain(); dry.gain.value = 0.85; const wet = ac.createGain(); wet.gain.value = 0.6;
    const pre = ac.createDelay(0.2); pre.delayTime.value = 0.045;
    const s = ac.createBufferSource(); s.buffer = bb;
    s.connect(dry).connect(env); s.connect(pre).connect(hall).connect(wet).connect(env);
    s.start(BELL_HIT - BELL_FILE_LEAD);
  }
  // title: a single strike whose resonance lingers in a wider hall until the film ends
  if (typeof BELL_B64 !== 'undefined' && TITLE_BELL >= 0) {         // title bell
    const bb2 = await ac.decodeAudioData(Uint8Array.from(atob(BELL_B64), ch => ch.charCodeAt(0)).buffer);
    const ir3 = ac.createBuffer(2, Math.floor(6.5 * SR), SR);
    for (let c = 0; c < 2; c++) { const d = ir3.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.0) * (i < SR * 0.03 ? i / (SR * 0.03) : 1); }
    const hall2 = ac.createConvolver(); hall2.buffer = ir3;
    const T0 = TITLE_BELL - BELL_FILE_LEAD;
    const gate = ac.createGain();                              // keep the first strike only, release before the second
    gate.gain.setValueAtTime(BELL_VOL, T0); gate.gain.setValueAtTime(BELL_VOL, T0 + 2.3); gate.gain.linearRampToValueAtTime(0, T0 + 3.15);
    const dry = ac.createGain(); dry.gain.value = 0.8; const wet = ac.createGain(); wet.gain.value = 0.95;
    const tail = ac.createGain(); tail.gain.setValueAtTime(1, T0); tail.gain.setValueAtTime(1, DUR - 1.2); tail.gain.linearRampToValueAtTime(0, DUR);
    const pre = ac.createDelay(0.2); pre.delayTime.value = 0.06;
    const s2 = ac.createBufferSource(); s2.buffer = bb2;
    s2.connect(gate); gate.connect(dry).connect(tail); gate.connect(pre).connect(hall2).connect(wet).connect(tail); tail.connect(out);
    s2.start(T0); s2.stop(T0 + 3.3);
  }
  const buf = await ac.startRendering();
  return toWavB64(buf);
}
