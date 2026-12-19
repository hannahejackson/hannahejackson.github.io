/* =========================================================
   sound.js: original "whoosh" sounds made entirely with code
   (Web Audio API). No audio files, no copyrighted sounds.
   Each whoosh = filtered noise whose pitch and volume sweep
   up and down, panning across the speakers.
   ========================================================= */
const Whoosh = (() => {
  let ctx = null;

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    return ctx;
  }

  // A buffer of random "air" noise
  function noise(c, seconds) {
    const len = Math.floor(c.sampleRate * seconds);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  /* The options. Change numbers here to fine-tune a sound.
     from/to = filter pitch sweep (Hz), dur = length (s),
     vol = loudness, pan = left->right sweep, q = how "focused". */
  const presets = {
    soft:    { name: 'Soft air',     dur: 1.4, from: 300,  to: 2400, vol: 0.5,  q: 0.9, pan: 0.8 },
    silk:    { name: 'Silk breeze',  dur: 1.8, from: 1200, to: 5000, vol: 0.3,  q: 0.6, pan: 0.5 },
    swirl:   { name: 'Deep swirl',   dur: 2.4, from: 140,  to: 900,  vol: 0.65, q: 1.4, pan: 1.0, wobble: true },
    shimmer: { name: 'Shimmer',      dur: 1.6, from: 400,  to: 3200, vol: 0.45, q: 1.0, pan: 0.7, chime: true },
    // Iceberg dive (placeholder until Hannah picks a dive sound): a soft downward whoosh
    dive:    { name: 'Dive (placeholder)', dur: 1.6, from: 1800, to: 600, end: 160, vol: 0.4, q: 1.1, pan: 0.2 }
  };

  function play(key = 'soft') {
    const c = getCtx();
    if (!c) return false;
    if (c.state === 'suspended') c.resume();
    const p = presets[key] || presets.soft;
    const t = c.currentTime;

    const src = c.createBufferSource();
    src.buffer = noise(c, p.dur);
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = p.q;
    filter.frequency.setValueAtTime(p.from, t);
    filter.frequency.exponentialRampToValueAtTime(p.to, t + p.dur * 0.55);
    filter.frequency.exponentialRampToValueAtTime(p.end || p.from * 0.8, t + p.dur);
    if (p.wobble) {  // slow swirl movement
      const lfo = c.createOscillator(), lfoGain = c.createGain();
      lfo.frequency.value = 3; lfoGain.gain.value = 120;
      lfo.connect(lfoGain).connect(filter.frequency);
      lfo.start(t); lfo.stop(t + p.dur);
    }
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(p.vol, t + p.dur * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + p.dur);
    let out = gain;
    if (c.createStereoPanner) {
      const pan = c.createStereoPanner();
      pan.pan.setValueAtTime(-p.pan, t);
      pan.pan.linearRampToValueAtTime(p.pan, t + p.dur);
      gain.connect(pan); out = pan;
    }
    src.connect(filter).connect(gain);
    out.connect(c.destination);
    src.start(t); src.stop(t + p.dur);

    if (p.chime) {  // a soft rising sparkle on top
      [880, 1320, 1760].forEach((f, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = f;
        const s = t + 0.35 + i * 0.12;
        g.gain.setValueAtTime(0.0001, s);
        g.gain.exponentialRampToValueAtTime(0.06, s + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, s + 0.9);
        o.connect(g).connect(c.destination);
        o.start(s); o.stop(s + 1);
      });
    }
    return c.state === 'running';
  }

  function isBlocked() {
    const c = getCtx();
    return !c || c.state !== 'running';
  }

  return { play, presets, isBlocked, getCtx };
})();
