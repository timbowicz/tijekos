import { letter, letterAlles } from './letters.js';
import { geluid, geluidAan, zetGeluid } from './geluid.js';
import { probeer, lees, bewaar } from './slot.js';
import { bestelAdres } from './instellingen.js';
import { maakWis, toonWis } from './wis.js';
import { maakRace } from './race.js?v=3';

const $ = id => document.getElementById(id);
letterAlles();
const zeg = (el, tekst) => { letter(el, tekst); el.classList.remove('op'); void el.offsetWidth; el.classList.add('op'); };
function pok(tekst, x, y) {
  const p = document.createElement('div'); p.className = 'pok'; p.textContent = tekst; p.setAttribute('aria-hidden', 'true');
  p.style.left = Math.min(innerWidth - 110, Math.max(110, x)) + 'px'; p.style.top = y + 'px';
  (document.querySelector('dialog[open]') || document.body).append(p); setTimeout(() => p.remove(), 900);
}
const midden = el => { const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; };
function doe(el, klas, ms) { el.classList.remove(klas); void el.offsetWidth; el.classList.add(klas); clearTimeout(el['_' + klas]); el['_' + klas] = setTimeout(() => el.classList.remove(klas), ms); }

// Geluid
const oor = $('geluid');
oor.setAttribute('aria-pressed', geluidAan());
oor.onclick = () => { zetGeluid(!geluidAan()); oor.setAttribute('aria-pressed', geluidAan()); geluid.plop(); };

// De kaft
const gevonden = new Set(); let praatje, praatTijd;
for (const plek of document.querySelectorAll('.plek')) plek.onclick = () => {
  const d = plek.dataset;
  praatje?.remove(); clearTimeout(praatTijd);
  praatje = document.createElement('div'); praatje.className = 'ballon op'; praatje.setAttribute('role', 'status');
  letter(praatje, d.zeg);
  praatje.style.left = d.x + '%'; praatje.style.top = d.y + '%';
  $('plaat').append(praatje); praatTijd = setTimeout(() => praatje?.remove(), 2600);
  pok(d.klap, ...midden(plek)); geluid[d.geluid]();
  const nieuw = !gevonden.has(plek); gevonden.add(plek);
  $('teller').textContent = gevonden.size === 5 ? 'Alle 5 grapjes gevonden!' : `Tik op de plaat: ${gevonden.size} van 5 grapjes`;
  if (nieuw && gevonden.size === 5) setTimeout(geluid.goed, 500);
};

// Boze Torpedo
const kreten = ['Hé!', 'Ik zei: niet aanraken!', 'Grmpf...', 'Nog één keer en ik ontplof!'];
let boosheid = 0, bezig = false;
letter($('boos-zegt'));
$('boos').onclick = e => {
  if (bezig) return;
  const b = $('boos');
  if (boosheid < kreten.length) { zeg($('boos-zegt'), kreten[boosheid++]); doe(b, 'schud', 400); geluid.dunk(); return; }
  bezig = true; boosheid = 0; geluid.boem(); pok('BOEM!', ...midden(b)); doe(b, 'weg', 2100); zeg($('boos-zegt'), 'Waaah!');
  setTimeout(() => { geluid.dunk(); zeg($('boos-zegt'), 'Snap je het nu?'); bezig = false; }, 2100);
};

// Wie is wie
for (const b of document.querySelectorAll('#figuren button')) {
  const zinnen = b.dataset.zeg.split('|'); let i = 0, t;
  const ballon = document.createElement('span'); ballon.className = 'ballon'; ballon.hidden = true; ballon.setAttribute('role', 'status');
  b.querySelector('.toneel').append(ballon);
  b.onclick = () => {
    ballon.hidden = false; zeg(ballon, zinnen[i++ % zinnen.length]);
    doe(b, 'doe-' + b.dataset.doe, 1700); geluid[b.dataset.geluid]();
    clearTimeout(t); t = setTimeout(() => ballon.hidden = true, 2600);
  };
}

// Schuif
const schuif = $('schuif'), schuiver = schuif.querySelector('input');
schuiver.oninput = () => schuif.style.setProperty('--s', schuiver.value + '%');

// Film
const video = $('video'), speel = $('speel');
speel.onclick = () => { speel.hidden = true; video.controls = true; video.play().catch(() => { speel.hidden = false; video.controls = false; }); };
video.onended = () => { speel.hidden = false; video.controls = false; $('film-na').hidden = $('film-knop').hidden = false; };

// Dialogen
for (const d of document.querySelectorAll('dialog')) {
  d.querySelector('[data-sluit]').onclick = () => d.close();
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
}
document.querySelectorAll('[data-proef]').forEach(p => p.querySelector('button').onclick = () => { $('d-' + p.dataset.proef).showModal(); if (p.dataset.proef === 'race') race.toon(); });

// Voortgang
const PROEVEN = ['race', 'knop', 'sfinx'];
function gehaald(naam) { const s = lees(); bewaar({ proef: { ...s.proef, [naam]: true } }); toonStand(); }
function toonStand() {
  const s = lees(), klaar = PROEVEN.filter(n => s.proef?.[n]);
  for (const n of klaar) {
    const kaart = document.querySelector(`[data-proef=${n}]`), foto = kaart.querySelector('.foto');
    kaart.classList.add('gehaald'); kaart.querySelector('.knop').textContent = 'Nog een keer';
    if (!foto.querySelector('.stempel')) foto.insertAdjacentHTML('beforeend', '<span class="stempel"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2l11 14 17-6 3 18 17 4-7 17 9 15-17 7-1 18-18-3-12 13-13-12-18 4-2-18-17-6 8-16L2 34l17-5 3-18 17 5Z"/><path class="vink" d="M29 51l15 16 29-34"/></svg><b>Gehaald!</b></span>');
  }
  const open = s.sleutels?.code || (klaar.length === 3 && s.sleutels?.spel);
  if (open && !$('open-buidel')) {
    $('zak').insertAdjacentHTML('afterbegin', '<div id="open-buidel" class="open-zak"><p class="melding" style="margin:0 auto 14px;font-size:22px">De buidel is open!</p><a class="knop rood" href="../buidel/">Kruip erin</a></div>');
    $('code').hidden = !!s.sleutels?.code;
    if (!s.sleutels?.code) $('code').style.marginTop = '30px';
  }
  $('stand').querySelectorAll('i').forEach((ster, n) => ster.classList.toggle('aan', n < klaar.length));
  toonWis();
  $('stand-tekst').textContent = s.sleutels?.code && klaar.length < 3 ? 'De buidel is open met de codezin!' : klaar.length === 3 ? 'Alle 3 de spelletjes gehaald!' : `${klaar.length} van de 3 spelletjes gehaald${['', ', nog twee!', ', nog eentje!'][klaar.length]}`;
}
toonStand();
maakWis(() => location.reload());
const naarBuidel = () => PROEVEN.every(n => lees().proef?.[n]);
function vier(d) { geluid.goed(); if (naarBuidel()) setTimeout(() => { $(d).close(); $('zak').scrollIntoView({ block: 'center' }); }, 2200); }

// Codewoord
$('code').onsubmit = async e => {
  e.preventDefault(); const m = $('code-melding'), knop = e.submitter || $('code').querySelector('button');
  knop.disabled = true; m.textContent = 'Even voelen in de buidel...';
  try {
    const r = await probeer($('woord').value);
    if (r?.code) { bewaar({ sleutels: r }); m.textContent = 'Het klopt! De buidel gaat open.'; geluid.goed(); pok('JAHOE!', innerWidth / 2, innerHeight / 2); setTimeout(() => location.href = '../buidel/', 900); }
    else { m.textContent = r ? 'Leuk geprobeerd! Dat is een antwoord voor de sfinx.' : 'Grmpf. Dat is de codezin niet.'; geluid.fout(); }
  } catch { m.textContent = 'De buidel zit klem. Heb je internet? Probeer het nog eens.'; }
  knop.disabled = false;
};

// Proef 1: de race
const race = maakRace($('baan'), geluid, (gewonnen) => {
  const s = $('race-start'); s.hidden = false; s.textContent = 'Nog een keer';
  if (gewonnen) { $('race-tekst').textContent = '"Hè, ben jij er al?" De slak stond er al. "Ik bleef hier staan. Jij liep een rondje!" Spel gehaald!'; gehaald('race'); vier('d-race'); }
  else { $('race-tekst').textContent = 'Dunk! Raket ziet sterretjes. Probeer het nog eens.'; geluid.fout(); s.focus(); }
});
$('race-start').onclick = () => { $('race-start').hidden = true; $('race-tekst').textContent = 'Rennen! Tik of druk op spatie om te springen.'; race.start(); $('baan').focus(); };
$('d-race').addEventListener('close', () => { race.stop(); $('race-start').hidden = false; });

// Proef 2: de knop
const lokken = [[20, 'Wat een mooie knop...'], [17, 'Eén keertje maar?'], [14, 'Er komt taart uit. Echt!'], [11, 'Raket mocht wel...'], [8, 'Kijk, een vliegende koe! Druk maar gauw!'], [5, 'Toe nou. Toe nou. Toe nou!'], [2, 'Ik hou het niet meer!']];
let tikker, over = 0;
function stopKnop() { clearInterval(tikker); tikker = null; $('rode').style.translate = ''; }
$('knop-start').onclick = () => {
  stopKnop(); over = 20; $('klok').textContent = over; $('knop-start').hidden = true; $('knop-foto').src = '../beeld/knop.webp';
  $('knop-tekst').textContent = 'Handen thuis!'; zeg($('gerrit-zegt'), lokken[0][1]);
  tikker = setInterval(() => {
    over--; $('klok').textContent = over;
    const l = lokken.find(x => x[0] === over); if (l) { zeg($('gerrit-zegt'), l[1]); geluid.plop(); }
    if (over < 15 && over > 0) $('rode').style.translate = `${(Math.random() * 60 - 30) | 0}px ${(Math.random() * 24 - 12) | 0}px`;
    if (over <= 0) { stopKnop(); zeg($('gerrit-zegt'), 'Jij bent echt sterk!'); $('knop-tekst').textContent = 'Gelukt! Jij hebt meer geduld dan Gerrit. Spel gehaald!'; $('knop-start').hidden = false; $('knop-start').textContent = 'Nog een keer'; gehaald('knop'); vier('d-knop'); }
  }, 1000);
};
$('rode').onclick = () => {
  const liep = !!tikker; stopKnop(); geluid.boem(); pok('BOEM!', ...midden($('rode')));
  $('knop-foto').src = '../beeld/knop-boem.webp'; zeg($('gerrit-zegt'), 'Hihi!');
  $('knop-tekst').textContent = liep ? 'Je drukte! Torpedo is niet blij. Begin opnieuw.' : 'We waren nog niet eens begonnen!';
  $('knop-start').hidden = false; $('knop-start').textContent = 'Opnieuw';
};
letter($('gerrit-zegt'));
$('d-knop').addEventListener('close', () => { stopKnop(); $('knop-start').hidden = false; });

// Proef 3: de sfinx
const hints = ['De dag van de sfinx duurt een heel leven.', 'Als baby kruipt het. Als opa heeft het een wandelstok.', 'Kijk eens in de spiegel.'];
let h = 0;
$('hint').onclick = () => { $('sfinx-tekst').textContent = hints[h]; geluid.plop(); if (++h >= hints.length) { h = 0; } };
$('raadsel').onsubmit = async e => {
  e.preventDefault(); const m = $('sfinx-tekst'), knop = $('raadsel').querySelector('button');
  knop.disabled = true; m.textContent = 'De sfinx denkt na...';
  try {
    const r = await probeer($('antwoord').value);
    if (r) { bewaar({ sleutels: { ...lees().sleutels, ...r } }); $('sfinx-foto').src = '../beeld/sfinx-goed.webp'; m.textContent = 'Klopt! De sfinx is er stil van. Spel gehaald!'; gehaald('sfinx'); vier('d-sfinx'); }
    else { m.textContent = 'Nee. De sfinx heeft de tijd, denk nog even na.'; geluid.fout(); }
  } catch { m.textContent = 'De sfinx hoort je niet. Heb je internet? Probeer het nog eens.'; }
  knop.disabled = false;
};

// Bestelbon
const uitgaven = [[1, 'Blunders!', '01'], [5, 'De outback op stelten!', '05'], [6, 'Sneller dan een slak?', '06'], [7, 'Van de woestijn naar de Alpen!', '07']];
$('kaften').innerHTML = uitgaven.map(([nr, t, f]) => `<fieldset><legend>Nummer ${nr}: ${t}</legend><img src="../beeld/kaft-${f}.webp?v=3" alt="" width="720" height="720" loading="lazy"><div class="t">${t}</div><div class="keus"><label><input type="checkbox" data-wat="Stripboek" data-nr="${nr}" data-t="${t}"><span>Stripboek</span></label><label><input type="checkbox" data-wat="Film" data-nr="${nr}" data-t="${t}"><span>Film</span></label></div></fieldset>`).join('');
$('kaften').querySelectorAll('.t').forEach(e => letter(e));
const keuzes = () => [...$('kaften').querySelectorAll(':checked')].map(c => `${c.dataset.wat} ${c.dataset.nr}: ${c.dataset.t}`);
const bonTekst = () => `Bestelbon Torpedo\n${keuzes().map(k => '- ' + k).join('\n')}\nVoor: ${$('voornaam').value.trim()}\n\ntijekos.nl`;
function toonBon() {
  const k = keuzes(); $('regels').replaceChildren(...(k.length ? k : ['Nog leeg. Kies een stripboek of een film.']).map(t => { const li = document.createElement('li'); li.textContent = t; if (!k.length) li.className = 'leeg'; return li; }));
  $('naamregel').textContent = 'Voor: ' + $('voornaam').value; $('bon-melding').textContent = '';
}
$('kaften').onchange = () => { geluid.plop(); toonBon(); }; $('voornaam').oninput = toonBon; toonBon();
$('bon').onsubmit = e => e.preventDefault();
function klopt() {
  if (!keuzes().length) { $('bon-melding').textContent = 'Kies eerst een stripboek of een film.'; $('kaften').querySelector('input').focus(); return false; }
  if (!$('voornaam').value.trim()) { $('bon-melding').textContent = 'Vul nog even je voornaam in.'; $('voornaam').focus(); return false; }
  return true;
}
$('bon-deel').onclick = async () => {
  if (!klopt()) return; const text = bonTekst();
  if (navigator.share) { try { await navigator.share({ title: 'Bestelbon Torpedo', text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); $('bon-melding').textContent = 'De bon is gekopieerd. Plak hem in een bericht aan Tijn of Jens.'; }
  catch { $('bon-melding').textContent = 'Delen lukt hier niet. Print de bon of maak er een foto van.'; }
};
$('bon-print').onclick = () => { if (klopt()) print(); };
if (bestelAdres) { const a = $('bon-mail'); a.hidden = false; a.href = '#'; a.onclick = e => { e.preventDefault(); if (klopt()) location.href = `mailto:${bestelAdres}?subject=${encodeURIComponent('Bestelbon Torpedo')}&body=${encodeURIComponent(bonTekst())}`; }; }
