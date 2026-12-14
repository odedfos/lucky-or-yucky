/* Lucky or Yucky – tiny synthesized sounds (WebAudio, no files). */
(function () {
  const L = window.LOY;
  let ctx = null;
  let muted = false;
  try { muted = localStorage.getItem('loy.mute') === '1'; } catch (e) {}

  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, opt = {}) {
    const a = ac(); if (!a || muted) return;
    const t = a.currentTime + (opt.at || 0);
    const o = a.createOscillator(), g = a.createGain();
    o.type = opt.type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (opt.to) o.frequency.exponentialRampToValueAtTime(opt.to, t + dur);
    if (opt.vib) {
      const v = a.createOscillator(), vg = a.createGain();
      v.frequency.value = opt.vib; vg.gain.value = opt.vibAmt || 12;
      v.connect(vg); vg.connect(o.frequency); v.start(t); v.stop(t + dur);
    }
    const vol = opt.vol || .18;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t); o.stop(t + dur + .05);
  }

  function noise(dur, opt = {}) {
    const a = ac(); if (!a || muted) return;
    const t = a.currentTime + (opt.at || 0);
    const len = Math.floor(a.sampleRate * dur);
    const buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(); s.buffer = buf;
    const f = a.createBiquadFilter(); f.type = opt.filter || 'bandpass';
    f.frequency.setValueAtTime(opt.freq || 1200, t);
    if (opt.to) f.frequency.exponentialRampToValueAtTime(opt.to, t + dur);
    f.Q.value = opt.q || 1;
    const g = a.createGain(), vol = opt.vol || .25;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(a.destination);
    s.start(t); s.stop(t + dur + .02);
  }

  const S = {
    tap()    { tone(660, .08, { type: 'triangle', vol: .12 }); },
    wobble() { tone(300, .18, { type: 'triangle', to: 420, vol: .08, vib: 18, vibAmt: 30 }); },
    rattle() { for (let i = 0; i < 5; i++) noise(.05, { at: i * .07, freq: 3000, q: 4, vol: .22 }); },
    slosh()  { noise(.45, { freq: 400, to: 1400, q: 2, vol: .25 }); noise(.35, { at: .3, freq: 1200, to: 300, q: 2, vol: .2 }); },
    squeak() { tone(900, .16, { type: 'square', to: 1800, vol: .06 }); tone(1100, .14, { at: .2, type: 'square', to: 1900, vol: .05 }); },
    tick()   { for (let i = 0; i < 4; i++) tone(2000, .03, { at: i * .25, type: 'square', vol: .06 }); },
    open()   { noise(.35, { freq: 600, to: 3000, q: .8, vol: .2 }); },
    good()   { [523, 659, 784, 1047].forEach((f, i) => tone(f, .22, { at: i * .09, type: 'triangle', vol: .16 })); },
    silly()  { tone(400, .12, { type: 'square', vol: .06 }); tone(300, .12, { at: .14, type: 'square', vol: .06 }); tone(500, .2, { at: .28, type: 'square', vol: .06 }); },
    bad()    { [392, 370, 349, 294].forEach((f, i) => tone(f, i === 3 ? .7 : .28, { at: i * .3, type: 'sawtooth', vol: .08, vib: i === 3 ? 6 : 0, vibAmt: 8 })); },
    chomp()  { for (let i = 0; i < 3; i++) noise(.07, { at: i * .22, freq: 700, q: 1.5, vol: .3 }); },
    gulp()   { tone(300, .12, { to: 150, vol: .2 }); tone(260, .12, { at: .16, to: 130, vol: .2 }); },
    spit()   { noise(.25, { freq: 2500, to: 600, q: 1, vol: .3 }); tone(220, .15, { type: 'square', to: 90, vol: .06 }); },
    burp()   { tone(110, .6, { type: 'sawtooth', to: 70, vol: .16, vib: 22, vibAmt: 20 }); },
    boom()   { noise(.9, { filter: 'lowpass', freq: 900, to: 60, vol: .5 }); tone(80, .6, { to: 35, vol: .3 }); },
    slip()   { tone(1200, .6, { to: 200, type: 'sine', vol: .14 }); noise(.2, { at: .62, freq: 300, filter: 'lowpass', vol: .4 }); },
    vroom()  { tone(70, .8, { type: 'sawtooth', to: 190, vol: .1, vib: 30, vibAmt: 15 }); },
    magic()  { [880, 1175, 1568, 1319, 1760].forEach((f, i) => tone(f, .18, { at: i * .07, vol: .08 })); },
    fanfare(){ [523, 523, 523, 659, 784, 659, 784].forEach((f, i) => tone(f, i > 4 ? .4 : .16, { at: [0, .15, .3, .45, .75, 1, 1.15][i], type: 'triangle', vol: .15 })); },
    bark()   { tone(520, .1, { type: 'sawtooth', to: 300, vol: .12 }); tone(560, .12, { at: .18, type: 'sawtooth', to: 320, vol: .12 }); },
    meow()   { tone(600, .45, { type: 'triangle', to: 900, vol: .1, vib: 7, vibAmt: 40 }); },
    honk()   { tone(330, .22, { type: 'square', vol: .09, vib: 30, vibAmt: 20 }); tone(330, .3, { at: .3, type: 'square', vol: .09, vib: 30, vibAmt: 20 }); },
    roar()   { tone(140, .8, { type: 'sawtooth', to: 70, vol: .15, vib: 18, vibAmt: 25 }); noise(.7, { freq: 500, to: 200, vol: .15 }); },
    fart()   { tone(95, .55, { type: 'sawtooth', to: 70, vol: .18, vib: 34, vibAmt: 30 }); noise(.4, { filter: 'lowpass', freq: 300, vol: .2 }); },
    alive()  { for (let i = 0; i < 3; i++) noise(.06, { at: i * .12, freq: 4500, q: 6, vol: .15 }); tone(1500, .08, { at: .4, type: 'triangle', to: 2200, vol: .05 }); },
    scream(){ tone(900, .55, { type: 'square', to: 1500, vol: .06, vib: 14, vibAmt: 90 }); tone(1300, .45, { at: .5, type: 'square', to: 1700, vol: .05, vib: 16, vibAmt: 90 }); },
    run()    { for (let i = 0; i < 8; i++) tone(i % 2 ? 180 : 220, .05, { at: i * .12, type: 'triangle', vol: .12 }); },
    stomp()  { for (let i = 0; i < 4; i++) { tone(70, .18, { at: i * .3, to: 45, vol: .3 }); noise(.12, { at: i * .3, filter: 'lowpass', freq: 250, vol: .3 }); } },
    grow()   { [262, 330, 392, 523, 659].forEach((f, i) => tone(f, .16, { at: i * .16, type: 'triangle', to: f * 1.12, vol: .12 })); },
    shrink() { [988, 784, 659, 523, 392].forEach((f, i) => tone(f, .14, { at: i * .14, type: 'square', to: f * .9, vol: .05 })); },
    plane()  { noise(1.6, { filter: 'lowpass', freq: 300, to: 1400, vol: .25 }); tone(140, 1.6, { type: 'sawtooth', to: 220, vol: .05, vib: 40, vibAmt: 6 }); },
    sadEnd() { [330, 311, 294, 262].forEach((f, i) => tone(f, .5, { at: i * .45, type: 'triangle', vol: .12 })); }
  };

  L.sfx = name => { try { S[name] && S[name](); } catch (e) {} };
  L.isMuted = () => muted;
  L.setMuted = m => {
    muted = m;
    try { localStorage.setItem('loy.mute', m ? '1' : '0'); } catch (e) {}
  };
  L.unlockAudio = () => { if (!muted) ac(); };
})();
