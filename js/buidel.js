import { letterAlles } from './letters.js';
import { geluid } from './geluid.js';
import { maakWis, toonWis } from './wis.js';
import { probeer, lees, bewaar, inhoud, plaatje } from './slot.js';
const $ = id => document.getElementById(id), vak = $('pagina');
const PROEVEN = ['race', 'knop', 'sfinx'];
const VERSLETEN = 'De buidel heeft een nieuw slot gekregen. Speel de spelletjes opnieuw of vraag om de nieuwe codezin.';
let strips = [], film = null, i = 0, beurt = 0, geladen = null;
letterAlles();

// Alles wat je met jouw sleutels mag zien: eerst nummer 1, dan de losse strips
const laad = () => geladen ??= (async () => {
  const s = lees().sleutels, alles = [];
  for (const soort of ['code', 'spel']) if (s[soort]) for (const x of await inhoud(soort, s[soort])) alles.push({ ...x, sleutel: s[soort] });
  strips = alles.filter(x => !x.type.startsWith('video')); film = alles.find(x => x.type.startsWith('video'));
})().catch(e => { geladen = null; throw e; });

const bericht = tekst => { vak.innerHTML = `<p class="laadt" role="status">${tekst}</p>`; };
function klem(opnieuw) {
  vak.innerHTML = '<div class="laadt"><p role="alert">De buidel zit klem. Heb je internet?</p><button class="knop">Probeer opnieuw</button></div>';
  vak.querySelector('button').onclick = opnieuw;
}

async function toonStrip(n, richting = 0) {
  i = Math.max(0, Math.min(strips.length - 1, n)); const x = strips[i], mijn = ++beurt;
  $('telt').textContent = `${i + 1} van ${strips.length}`;
  $('terug').disabled = i === 0; $('verder').disabled = i === strips.length - 1;
  const wacht = setTimeout(() => { if (mijn === beurt) bericht('Even graven in de buidel...'); }, 400);
  try {
    const el = new Image(); el.src = await plaatje(x.bestand, x.sleutel, x.type); el.alt = `Strip: ${x.titel}`; el.draggable = false;
    await el.decode().catch(() => {}); if (mijn !== beurt) return;
    // Omslaan: vooruit draait het oude blad weg, terug draait het nieuwe blad erover
    const oud = [...vak.querySelectorAll('img')].pop();
    if (oud && richting) {
      oud.className = ''; vak.replaceChildren(oud); vak.append(el);
      const blad = richting > 0 ? oud : el; blad.classList.add(richting > 0 ? 'om' : 'terug');
      setTimeout(() => { if (mijn === beurt) { el.className = ''; vak.replaceChildren(el); } }, 430);
    } else vak.replaceChildren(el);
    const v = strips[i + 1]; if (v) plaatje(v.bestand, v.sleutel, v.type).catch(() => {});
  } catch { if (mijn === beurt) klem(() => toonStrip(i)); }
  finally { clearTimeout(wacht); }
}
async function toonFilm() {
  const mijn = ++beurt; bericht('De film wordt opgezet...');
  try {
    const url = await plaatje(film.bestand, film.sleutel, film.type); if (mijn !== beurt) return;
    const el = document.createElement('video'); el.src = url; el.controls = true; el.playsInline = true; el.setAttribute('aria-label', 'De film van Torpedo');
    vak.replaceChildren(el); el.play().catch(() => {});
  } catch { if (mijn === beurt) klem(toonFilm); }
}

// Kiezen, strips of film. Het staat in het adres, dus de terugknop van de telefoon werkt ook.
async function toon() {
  const s = lees(), open = s.sleutels?.code || (s.sleutels?.spel && PROEVEN.every(n => s.proef?.[n]));
  let wat = location.hash.slice(1); if (!open || !['strips', 'film'].includes(wat) || (wat === 'film' && !s.sleutels.code)) wat = '';
  beurt++; vak.replaceChildren();
  $('dicht').hidden = !!open; $('keuze').hidden = !open || !!wat; $('lezer').hidden = !wat;
  $('dieper').hidden = !open || !!wat || !!s.sleutels.code; $('kop').classList.toggle('sr', !!wat);
  document.body.classList.toggle('leest', !!wat);
  if (wat) $('wis').hidden = true; else toonWis();
  $('film-uitleg').textContent = s.sleutels?.code ? 'Kijk de film' : 'Alleen met de codezin'; $('kies-film').classList.toggle('slot', !s.sleutels?.code);
  if (!open) return;
  document.querySelectorAll('.wissel a').forEach(a => { const aan = a.hash === '#' + wat; a.classList.toggle('licht', !aan); if (aan) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  $('lezer').dataset.wat = wat;
  if (wat) scrollTo({ top: 0, behavior: 'instant' });
  try { await laad(); }
  catch (e) {
    if (e.name === 'OperationError') { bewaar({ sleutels: null, proef: null }); history.replaceState(null, '', location.pathname); toon(); $('dicht').querySelector('p').textContent = VERSLETEN; return; }
    if (wat) klem(toon); return;
  }
  $('strip-uitleg').textContent = `Blader door ${strips.length} strips`;
  if (location.hash.slice(1) !== wat) return;
  if (wat === 'strips') toonStrip(i); else if (wat === 'film') toonFilm();
}
addEventListener('hashchange', toon);
function naarCodezin(e) { if (lees().sleutels?.code) return; e.preventDefault(); if (location.hash) location.hash = ''; setTimeout(() => { $('dieper').scrollIntoView({ block: 'center' }); $('woord').focus({ preventScroll: true }); }, 60); }
$('kies-film').onclick = naarCodezin; document.querySelector('.wissel a[href="#film"]').onclick = naarCodezin;

// Bladeren: knoppen, pijltjes, vegen of op het blad tikken
const stap = d => { if ($('lezer').dataset.wat === 'strips' && !$('lezer').hidden && i + d >= 0 && i + d < strips.length) { geluid.plop(); toonStrip(i + d, d); } };
$('terug').onclick = () => stap(-1); $('verder').onclick = () => stap(1);
addEventListener('keydown', e => { if (e.target.matches('input,video')) return; if (e.key === 'ArrowLeft') stap(-1); if (e.key === 'ArrowRight') stap(1); });
let sx = null, sy, geveegd = 0;
vak.addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, { passive: true });
vak.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { geveegd = Date.now(); stap(dx < 0 ? 1 : -1); } });
vak.addEventListener('click', e => { if (e.target.tagName !== 'IMG' || Date.now() - geveegd < 500) return; const r = vak.getBoundingClientRect(); stap(e.clientX > r.x + r.width / 2 ? 1 : -1); });

$('code').onsubmit = async e => {
  e.preventDefault(); const m = $('code-melding'), k = $('code').querySelector('button'); k.disabled = true; m.textContent = 'Even voelen in de buidel...';
  try {
    const r = await probeer($('woord').value);
    if (r?.code) { bewaar({ sleutels: r }); geladen = null; i = 0; geluid.goed(); toon(); scrollTo({ top: 0 }); } else { m.textContent = 'Grmpf. Dat is de codezin niet.'; geluid.fout(); }
  } catch { m.textContent = 'De buidel zit klem. Heb je internet? Probeer het nog eens.'; }
  k.disabled = false;
};
maakWis(() => { location.href = '../torpedo/#buidel'; });
toon();
