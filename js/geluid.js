// Alle geluidjes worden hier gemaakt, er zijn geen geluidsbestanden.
let ctx, aan = true;
try { aan = localStorage.getItem('torpedo-geluid') !== 'uit'; } catch {}
export const geluidAan = () => aan;
export function zetGeluid(v) { aan = v; try { localStorage.setItem('torpedo-geluid', v ? 'aan' : 'uit'); } catch {} }
function audio() {
  if (!aan) return null;
  try { ctx ??= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch { return null; }
}
function toon(van, naar, duur, { soort = 'sine', vol = .18, na = 0 } = {}) {
  const c = audio(); if (!c) return;
  const t = c.currentTime + na, o = c.createOscillator(), g = c.createGain();
  o.type = soort; o.frequency.setValueAtTime(van, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, naar), t + duur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + duur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + duur + .02);
}
function ruis(duur, freq, vol = .3) {
  const c = audio(); if (!c) return;
  const b = c.createBuffer(1, c.sampleRate * duur, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol; s.buffer = b;
  s.connect(f).connect(g).connect(c.destination); s.start();
}
export const geluid = {
  boing: () => { toon(160, 520, .16, { soort: 'triangle' }); toon(520, 210, .28, { soort: 'triangle', na: .15 }); },
  spring: () => toon(240, 620, .16, { soort: 'triangle', vol: .12 }),
  dunk: () => { toon(190, 48, .26, { soort: 'square', vol: .12 }); ruis(.18, 700, .35); },
  boem: () => { ruis(.9, 480, .8); toon(120, 28, .7, { vol: .4 }); },
  biep: () => [0, .16, .32, .62, .78].forEach((na, i) => toon(i > 2 ? 660 : 880, i > 2 ? 660 : 880, .11, { soort: 'square', vol: .06, na })),
  zoef: () => { ruis(.45, 2600, .16); toon(300, 1300, .4, { vol: .06 }); },
  plop: () => toon(420, 760, .08, { vol: .13 }),
  zucht: () => ruis(.8, 900, .14),
  goed: () => [523, 659, 784, 1047].forEach((f, i) => toon(f, f, .2, { soort: 'triangle', vol: .13, na: i * .1 })),
  fout: () => { toon(230, 180, .2, { soort: 'sawtooth', vol: .07 }); toon(180, 110, .36, { soort: 'sawtooth', vol: .07, na: .2 }); },
};
