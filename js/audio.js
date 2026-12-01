// Sons générés en code (style 8 bits) avec la Web Audio API.
const Audio8 = (() => {
  let ac = null, master = null, murGain = null, noiseBuf = null;
  let on = true;
  try { on = localStorage.getItem('ens-son') !== '0'; } catch (e) {}

  function ensure() {
    if (!on) return;
    if (!ac) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ac = new Ctx();
      master = ac.createGain();
      master.gain.value = 0.5;
      master.connect(ac.destination);
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      // Brouhaha de classe : bruit filtré + légère ondulation
      const src = ac.createBufferSource();
      src.buffer = noiseBuf; src.loop = true;
      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 0.7;
      const wob = ac.createGain(); wob.gain.value = 0.7;
      const lfo = ac.createOscillator(); lfo.frequency.value = 2.3;
      const lg = ac.createGain(); lg.gain.value = 0.3;
      lfo.connect(lg).connect(wob.gain);
      murGain = ac.createGain(); murGain.gain.value = 0;
      src.connect(bp).connect(wob).connect(murGain).connect(master);
      src.start(); lfo.start();
    }
    if (ac.state === 'suspended') ac.resume();
  }

  function ready() { return ac && on; }

  function mur(v, tc) {
    if (!ac) return;
    murGain.gain.cancelScheduledValues(ac.currentTime);
    murGain.gain.setTargetAtTime(v, ac.currentTime, tc || 0.3);
  }

  function tone(f, dur, type, vol, when, fEnd) {
    if (!ready()) return;
    const t = ac.currentTime + (when || 0);
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(f, t);
    if (fEnd) o.frequency.exponentialRampToValueAtTime(fEnd, t + dur);
    g.gain.setValueAtTime(vol || 0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function noise(dur, f, vol, when, fEnd, q) {
    if (!ready()) return;
    const t = ac.currentTime + (when || 0);
    const s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf;
    bp.type = 'bandpass'; bp.Q.value = q || 1;
    bp.frequency.setValueAtTime(f, t);
    if (fEnd) bp.frequency.exponentialRampToValueAtTime(fEnd, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp).connect(g).connect(master);
    s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }

  const sfx = {
    scrape: () => noise(0.3, 900, 0.35, 0, 260, 4),
    sting: () => tone(190, 0.3, 'sawtooth', 0.07, 0, 110),
    step: () => noise(0.07, 160, 0.6, 0, null, 1.5),
    door: () => { tone(150, 0.4, 'sawtooth', 0.04, 0, 85); noise(0.15, 110, 0.8, 0.35, null, 1); },
    thump: () => tone(70, 0.2, 'sine', 0.35, 0, 45),
    chalk: () => noise(0.6, 3200, 0.12, 0, 4800, 6),
    marker: () => noise(0.35, 2200, 0.1, 0, 1600, 3),
    tap: () => tone(1800, 0.03, 'square', 0.03),
    ring: () => { for (let i = 0; i < 3; i++) { tone(880, 0.12, 'square', 0.03, i * 0.4); tone(660, 0.12, 'square', 0.03, i * 0.4 + 0.14); } },
    notif: () => { tone(1320, 0.06, 'square', 0.03); tone(1760, 0.08, 'square', 0.03, 0.07); },
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.15, 'square', 0.06, i * 0.11)),
    mid: () => { tone(523, 0.15, 'square', 0.05); tone(523, 0.25, 'square', 0.05, 0.18); },
    lose: () => { tone(392, 0.22, 'sawtooth', 0.06); tone(294, 0.45, 'sawtooth', 0.06, 0.22); },
    click: () => tone(660, 0.04, 'square', 0.03)
  };

  function play(name) { if (sfx[name]) sfx[name](); }
  function blip(p) { tone(p * (0.94 + Math.random() * 0.12), 0.045, 'square', 0.045); }

  function setOn(v) {
    on = v;
    try { localStorage.setItem('ens-son', v ? '1' : '0'); } catch (e) {}
    if (v) { ensure(); if (master) master.gain.setTargetAtTime(0.5, ac.currentTime, 0.05); }
    else if (master) master.gain.setTargetAtTime(0, ac.currentTime, 0.05);
  }

  return { ensure, mur, play, blip, setOn, isOn: () => on };
})();
