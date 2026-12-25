import { letter } from './letters.js';
import { geluid } from './geluid.js';
import { maakWis } from './wis.js';
import { probeer, lees, bewaar, inhoud, plaatje } from './slot.js';
const $ = id => document.getElementById(id);
let boek, sleutel, lijst = [], i = 0, beurt = 0;

async function toon(n, richting = 1) {
  i = Math.max(0, Math.min(lijst.length - 1, n)); const x = lijst[i], mijn = ++beurt, vak = $('pagina');
  letter($('titel'), x.titel); $('telt').textContent = `${i + 1} van ${lijst.length}`;
  $('terug').disabled = i === 0; $('verder').disabled = i === lijst.length - 1;
  const wacht = setTimeout(() => { if (mijn === beurt) vak.innerHTML = '<p class="laadt" role="status">Even graven in de buidel...</p>'; }, 180);
  try {
    const url = await plaatje(x.bestand, sleutel, x.type); if (mijn !== beurt) return;
    let el;
    if (x.type.startsWith('video')) { el = document.createElement('video'); el.src = url; el.controls = true; el.playsInline = true; el.setAttribute('aria-label', x.titel); }
    else { el = new Image(); el.src = url; el.alt = `Strip: ${x.titel}`; el.className = 'in'; el.style.setProperty('--r', richting); await el.decode().catch(() => {}); if (mijn !== beurt) return; }
    vak.replaceChildren(el);
    const v = lijst[i + 1]; if (v && !v.type.startsWith('video')) plaatje(v.bestand, sleutel, v.type).catch(() => {});
  } catch {
    if (mijn !== beurt) return;
    vak.innerHTML = '<div class="laadt"><p role="alert">Deze strip zit vast. Heb je internet?</p><button class="knop">Probeer opnieuw</button></div>'; vak.querySelector('button').onclick = () => toon(i);
  } finally { clearTimeout(wacht); }
}
async function start(soort) {
  const s = lees(); boek = soort; sleutel = s.sleutels[soort];
  $('lezer').hidden = false; $('kies').hidden = !s.sleutels.code; $('dieper').hidden = !!s.sleutels.code;
  document.querySelectorAll('[data-boek]').forEach(b => { b.classList.toggle('licht', b.dataset.boek !== soort); b.setAttribute('aria-pressed', b.dataset.boek === soort); });
  try { lijst = await inhoud(soort, sleutel); }
  catch (e) {
    // Andere sleutel (nieuw codewoord) of geen internet
    if (e.name === 'OperationError') { bewaar({ sleutels: null, proef: null }); $('lezer').hidden = $('dieper').hidden = true; $('dicht').hidden = false; $('dicht').querySelector('p').textContent = 'De buidel heeft een nieuw slot gekregen. Speel de spelletjes opnieuw of vraag om de nieuwe codezin.'; return; }
    $('pagina').innerHTML = '<div class="laadt"><p role="alert">De buidel zit klem. Heb je internet?</p><button class="knop">Probeer opnieuw</button></div>'; $('pagina').querySelector('button').onclick = () => start(soort); return;
  }
  toon(0);
}
const stap = d => { if (i + d >= 0 && i + d < lijst.length) { geluid.plop(); toon(i + d, d); } };
$('terug').onclick = () => stap(-1); $('verder').onclick = () => stap(1);
addEventListener('keydown', e => { if (e.target.matches('input,video') || !lijst.length) return; if (e.key === 'ArrowLeft') stap(-1); if (e.key === 'ArrowRight') stap(1); });
let sx, sy;
$('pagina').addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, { passive: true });
$('pagina').addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) stap(dx < 0 ? 1 : -1); });
document.querySelectorAll('[data-boek]').forEach(b => b.onclick = () => start(b.dataset.boek));
$('code').onsubmit = async e => {
  e.preventDefault(); const m = $('code-melding'), k = $('code').querySelector('button'); k.disabled = true; m.textContent = 'Even voelen in de buidel...';
  try {
    const r = await probeer($('woord').value);
    if (r?.code) { bewaar({ sleutels: r }); geluid.goed(); start('code'); scrollTo({ top: 0 }); } else { m.textContent = 'Grmpf. Dat is de codezin niet.'; geluid.fout(); }
  } catch { m.textContent = 'De buidel zit klem. Heb je internet? Probeer het nog eens.'; }
  k.disabled = false;
};
maakWis(() => { location.href = '../torpedo/#buidel'; });
const s = lees(), mag = s.sleutels?.code ? 'code' : s.sleutels?.spel && ['race', 'knop', 'sfinx'].every(n => s.proef?.[n]) ? 'spel' : null;
if (mag) start(mag); else $('dicht').hidden = false;
