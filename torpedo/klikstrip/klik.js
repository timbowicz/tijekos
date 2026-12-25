// Klikstrip: tik een vakje wakker, kijk en luister, en ga door naar het volgende.
import { letterAlles } from '../../js/letters.js';
import { geluid, geluidAan, zetGeluid, toon, laadGeluid, speel } from '../../js/geluid.js?v=2';
const $ = id => document.getElementById(id), blad = $('blad'), toneel = $('toneel'), door = $('door');
const vakjes = [...document.querySelectorAll('.pv')], rustig = matchMedia('(prefers-reduced-motion:reduce)').matches;
letterAlles();
for (const n of ['knop', 'pok', 'vlieg', 'tippel', 'bibber', 'boem', 'lach', 'vogels']) laadGeluid(n, new URL(`geluid/${n}.mp3`, import.meta.url));
$('geluid').setAttribute('aria-pressed', geluidAan());
$('geluid').onclick = () => { zetGeluid(!geluidAan()); $('geluid').setAttribute('aria-pressed', geluidAan()); geluid.plop(); };

let vanzelf; // na een seconde gaat de strip vanzelf verder, tikken mag ook
let nu = 0, stand = 'wacht', gehad = 0, eind = false, ronde = 0, lopend = [];
const wacht = ms => new Promise(r => setTimeout(r, ms));
const an = (el, beelden, ms, extra = {}) => { const a = el.animate(beelden, { duration: rustig ? 1 : ms, fill: 'both', easing: 'ease-out', ...extra, ...(rustig ? { iterations: 1, delay: 0 } : {}) }); lopend.push(a); return a.finished.catch(() => {}); };
const VEER = 'cubic-bezier(.3,1.7,.5,1)', q = (n, s) => vakjes[n].querySelector(s);
const plop = el => an(el, [{ transform: 'scale(0) rotate(-12deg)', opacity: 1 }, { transform: 'none', opacity: 1 }], 320, { easing: VEER });
const schud = (el, px, ms = 420) => an(el, [0, 1, -.8, .6, -.4, .2, 0].map((k, i) => ({ transform: `translate(${k * px}px,${(i % 2 ? -1 : 1) * k * px * .6}px)` })), ms, { fill: 'none' });

// Per vakje: hoe het klaarstaat, en wat er gebeurt als je tikt
const zet = (el, stijl) => Object.assign(el.style, stijl);
const spel = [
  { start() { zet(q(0, '.ballon'), { opacity: 0 }); zet(q(0, '.t'), { transform: 'translateX(-9%)' }); },
    async speel() {
      const t = q(0, '.t'); geluid.plop(); plop(q(0, '.ballon')); await wacht(900);
      geluid.spring(); await an(t, [{ transform: 'translateX(-9%)' }, { transform: 'translate(-13%,1%) scale(.98,1.02)', offset: .55 }, { transform: 'translateX(1.2%)' }], 520, { easing: 'ease-in' });
      speel('knop'); schud(q(0, '.beeld'), 5, 300); await an(t, [{ transform: 'translateX(1.2%)' }, { transform: 'none' }], 160);
      await wacht(900);
    } },
  { start() { zet(q(1, '.knal'), { opacity: 0 }); zet(q(1, '.t'), { opacity: 0 }); zet(q(1, '.t0'), { opacity: 1, transformOrigin: '0 0', transform: 'translate(25.6%,14%) scale(.85)' }); zet(q(1, '.g'), { opacity: 0, transform: 'translateX(46%)' }); },
    async speel() {
      const t = q(1, '.t'), g = q(1, '.g'), b = q(1, '.beeld');
      [0, 110, 220, 330].forEach(ms => setTimeout(() => toon(140 + ms / 3, 150 + ms / 3, .08, { soort: 'sawtooth', vol: .06 }), ms)); await schud(b, 3, 480);
      speel('pok', 1); g.style.opacity = 1; await an(g, [{ transform: 'translateX(46%)' }, { transform: 'translateX(12%)' }], 90, { easing: 'linear' });
      geluid.dunk(); q(1, '.t0').style.opacity = 0; t.style.opacity = 1;
      an(q(1, '.straal'), [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.1)', offset: .4 }, { opacity: .85, transform: 'none' }], 380);
      an(g, [{ transform: 'translateX(12%)' }, { transform: 'translateX(-5%)', offset: .4 }, { transform: 'translateX(2%)', offset: .7 }, { transform: 'none' }], 420);
      an(t, [{ transform: 'translate(16%,14%) rotate(9deg)' }, { transform: 'translate(-7%,-6%) rotate(-7deg)', offset: .5 }, { transform: 'none' }], 520);
      plop(q(1, '.knal')); schud(vakjes[1], 13, 460); await wacht(560);
      speel('vlieg', .6); an(t, [{ transform: 'none' }, { transform: 'translateY(-2.5%) rotate(-2deg)' }], 700, { iterations: 4, direction: 'alternate', easing: 'ease-in-out' }); await wacht(900);
    } },
  { start() { zet(q(2, '.ballon'), { opacity: 0 }); zet(q(2, '.g'), { transform: 'translateX(-51%)' }); },
    async speel() {
      const g = q(2, '.g'), t = q(2, '.t'), stap = 9; geluid.plop();
      speel('tippel');
      const pas = []; for (let i = 0; i <= stap * 2; i++) pas.push({ transform: `translate(${-51 + 51 * i / (stap * 2)}%,${i % 2 ? -3 : 0}%) rotate(${i % 4 === 1 ? -3 : i % 4 === 3 ? 3 : 0}deg)` });
      const loop = an(g, pas, stap * 150, { easing: 'linear' }); await wacht(650);
      speel('bibber', .7); plop(q(2, '.ballon')); an(t, [{ transform: 'none' }, { transform: 'translate(1%,-1%)' }], 70, { iterations: 14, direction: 'alternate' });
      await loop; await wacht(300); toon(700, 1100, .1, { vol: .1 }); toon(700, 1200, .12, { vol: .1, na: .13 });
      await an(g, [{ transform: 'none' }, { transform: 'translate(1%,-3%)', offset: .4 }, { transform: 'none' }], 300);
    } },
  { start() { zet(q(3, '.knal'), { opacity: 0 }); zet(q(3, '.dichtbij'), { opacity: 1, transform: 'translate(-23.5%,-13%) scale(2.3)' }); },
    async speel() {
      toon(180, 90, .07, { soort: 'square', vol: .22 }); const d = q(3, '.dichtbij'); await an(d, [{ transform: 'translate(-23.5%,-13%) scale(2.3)' }, { transform: 'translate(-23.5%,-13%) scale(2.5)' }], 260);
      toon(1300, 400, .5, { vol: .08 }); await wacht(520);
      speel('boem', 1); geluid.boem(); an(q(3, '.flits'), [{ opacity: 1 }, { opacity: 1, offset: .25 }, { opacity: 0 }], 520); d.style.opacity = 0;
      plop(q(3, '.knal')); schud(vakjes[3], 18, 720); navigator.vibrate?.(120);
      an(q(3, '.rook'), [{ opacity: 1, transform: 'scale(.9)' }, { opacity: 1, transform: 'scale(1.3)', offset: .35 }, { opacity: 0, transform: 'scale(1.9)' }], 1500);
      an(q(3, '.t'), [{ transform: 'rotate(-2.5deg)' }, { transform: 'rotate(2.5deg)' }], 520, { iterations: 5, direction: 'alternate', easing: 'ease-in-out' }); zet(q(3, '.t'), { transformOrigin: '30% 96%' }); await wacht(1250);
      speel('lach'); setTimeout(() => speel('vogels', .45), 900);
      zet(q(3, '.g'), { transformOrigin: '70% 80%' }); an(q(3, '.g'), [{ transform: 'none' }, { transform: 'translateY(-2.5%) rotate(-2deg)' }], 130, { iterations: 12, direction: 'alternate' }); await wacht(1100);
    } },
];

// De camera: één vakje groot in beeld, of het hele blad
function camera(n) {
  blad.classList.toggle('groot', n != null);
  const w = toneel.clientWidth, h = toneel.clientHeight, v = n == null ? { x: 0, y: 0, w: 960, h: 1280, r: 10 } : { x: vakjes[n].offsetLeft, y: vakjes[n].offsetTop, w: 440, h: 553, r: 22 };
  const s = Math.min(w / (v.w + v.r * 2), h / (v.h + v.r * 2));
  blad.style.transform = `translate(${w / 2 - (v.x + v.w / 2 + 3) * s}px,${h / 2 - (v.y + v.h / 2 + 3) * s}px) scale(${s})`;
}
function klaarzetten(n) { for (const a of lopend) if (vakjes[n].contains(a.effect.target)) a.cancel(); lopend = lopend.filter(a => a.playState !== 'idle'); vakjes[n].querySelectorAll('.beeld img,.beeld div,.ballon,.knal').forEach(e => e.removeAttribute('style')); spel[n].start(); }
function naar(n) {
  nu = n; stand = 'wacht'; klaarzetten(n); vakjes[n].classList.add('open'); vakjes.forEach((v, i) => v.classList.toggle('wacht', i === n));
  document.body.classList.remove('eind'); $('meer').hidden = true; door.textContent = 'Tik op het vakje'; camera(n);
}
function heleBlad() { stand = 'eind'; eind = true; document.body.classList.add('eind'); vakjes.forEach(v => v.classList.remove('wacht')); door.textContent = 'Nog een keer'; $('meer').hidden = false; camera(null); $('verslag').textContent = 'De strip is af. Tik op een vakje om het nog eens te zien.'; }
async function tik() {
  clearTimeout(vanzelf);
  if (stand === 'bezig') return;
  if (stand === 'wacht') {
    const r = ronde; stand = 'bezig'; vakjes[nu].classList.remove('wacht'); door.disabled = true;
    await spel[nu].speel(); if (r !== ronde) return;
    gehad = Math.max(gehad, nu + 1); $('bolletjes').querySelectorAll('i').forEach((b, i) => b.classList.toggle('aan', i < gehad));
    $('verslag').textContent = `Vakje ${nu + 1} is open.`; door.disabled = false; stand = 'klaar'; door.textContent = eind || nu === 3 ? 'Hele strip' : 'Volgend vakje';
    vanzelf = setTimeout(tik, nu === 3 ? 1800 : 1000);
  } else if (stand === 'klaar') { if (eind || nu === 3) { const eerst = !eind; heleBlad(); if (eerst) setTimeout(geluid.goed, 600); } else { geluid.zoef(); naar(nu + 1); } }
}
function opnieuw() { clearTimeout(vanzelf); ronde++; eind = false; gehad = 0; $('bolletjes').querySelectorAll('i').forEach(b => b.classList.remove('aan')); vakjes.forEach(v => v.classList.remove('open')); naar(0); }
door.onclick = () => stand === 'eind' ? opnieuw() : tik();
toneel.onclick = e => { if (stand !== 'eind') return tik(); const n = vakjes.findIndex(v => v.contains(e.target)); if (n >= 0) { geluid.plop(); naar(n); } };
const hermeet = () => { blad.style.transition = 'none'; camera(stand === 'eind' ? null : nu); void blad.offsetWidth; blad.style.transition = ''; };
addEventListener('resize', hermeet);

// Eerst even het hele blad, dan naar vakje 1
spel.forEach(s => s.start()); blad.style.transition = 'none'; camera(null); void blad.offsetWidth; blad.style.transition = ''; door.disabled = true; stand = 'bezig';
Promise.all([...document.querySelectorAll('.pv img')].map(i => i.decode().catch(() => {}))).then(() => wacht(700)).then(() => { door.disabled = false; naar(0); });
