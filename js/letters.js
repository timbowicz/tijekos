// De letters uit de Torpedo-strips, als lijntekening. Zo praten de ballonnen op de site hetzelfde als in de boekjes.
const glyph={
A:[16,'M0 20L6.8 1.4Q7.8 -1.6 8.8 1L16 20M3.3 13.4L13 12.6'],
B:[14,'M1 0L.6 19.7M1 1 C13 -4 17 6.7 2 9.2C17 6.2 19 21.3 .8 19.8'],
C:[14,'M13 3Q10 -2.6 4.7 1.7C-3 8.5 .2 26 13.6 18'],
D:[15,'M.3 .3L.6 19.8M.3 .3C18 -1.4 20.7 19 1 19.8'],
E:[13,'M12.6 0L.6 1 .2 19.9 12.9 19M.7 10L10.3 9.3'],
F:[13,'M13 0L1 .7 .4 20 M1 9.6L10 9'],
G:[16,'M14 3C10 -3 1 .5 .5 11 Q.3 25 14.4 18.5L15 10.1 8.9 10.8'],
H:[15,'M.5 0L.1 20M14 .1L14.6 20M.7 10 Q7 9 14 9.1'],
I:[3,'M1.3 .2L1.5 20'],
J:[12,'M11 .1L10 14 C9 21 2 23 .2 14'],
K:[15,'M.6 .1L.4 20M14 .2L1 11.6 14.2 20'],
L:[12,'M.9 .1L.3 19.9 11.6 19'],
M:[19,'M0 20L1.7 .6 9.7 14.8 17.1 0 19 19.7'],
N:[15,'M.1 20L1 .4 14.4 19.6 14.8 .1'],
O:[16,'M8 .2C-1 0 -3 20.7 8.3 20C18.6 19.7 17.9 -.4 8 .2'],
P:[14,'M.5 .4L.2 20M1 .9C17 -4.4 18.2 11.5 .7 11.7'],
Q:[17,'M7 .3C-2 2 -3.2 20.5 8.6 19.7C18.4 19.1 17.2 -1.2 7 .3M9 13L17 21'],
R:[15,'M.8 .3L.2 20M1 1C13.5 -4 19 8.1 1.8 10.6L14.7 20'],
S:[14,'M13 2C8 -2.6 -1.7 2 .8 6.6C2.5 9.6 16 9 13.3 16C11.3 21.7 3.2 21 .4 17.2'],
T:[15,'M.2 1L15 0M7.8 .9L7.3 20'],
U:[15,'M.7 .2C0 7.7 -1.7 21.4 7.3 20C15.3 19 14.2 9.5 14.6 0'],
V:[16,'M.2 .1L7 20 15.7 0'],
W:[21,'M0 .3L3 20 10.9 5.3 16 20 21 0'],
X:[15,'M1 0L14.8 20M14.4 0L.4 20'],
Y:[16,'M.2 0L8 10.7 15.8 0M8 10.7L7.2 19.9'],
Z:[15,'M.6 1.2L14.1 .2 .3 19.7 15.2 18.8'],
'!':[4,'M3 -1L1 13M.8 19L.7 20'],
'?':[13,'M0 4.1C1 -2.4 14 -1.1 12 5C11.2 8.9 4.1 9 5.2 14M5.2 19.4L5.2 20'],
'.':[3,'M1.1 19L1 20'],
',':[4,'M2.4 18L.4 23.6'],
'’':[4,'M2.7 -.1L.5 5.6'],
'…':[17,'M.5 19.6l0 .4M8.2 19l0 .5M16 19.1l0 .6'],
'-':[10,'M.5 10.2L9.3 9.8'],
':':[3,'M1 6L1 7M.8 18L.8 19'],
'1':[9,'M0 6L7.4 0 6.3 20'],
'2':[13,'M.6 3.5C4 -3.2 16 -.2 11 8Q9.2 11.5 .5 19.6L13 19.2'],
'5':[14,'M13 .1L2 1 1.3 9.2C11.8 4 17.7 15.2 10.3 19C6.7 20.7 2.8 19.8 .1 17.7'],
'0':[14,'M7 .2C-.7 .1 -3.4 21.4 7.2 20C16.2 18.7 15.7 0 7 .2'],
'3':[14,'M1 3C6 -3 19 1 9 9L5 10C18 8 15 24 1 19'],
'4':[15,'M9 0L.4 13H14 M12 4L11 20'],
'6':[14,'M12 1C3 -3 -5 22 7 20C16 20 16 6 6 9Q3 10 1 14'],
'7':[14,'M0 1L13 0 4 20'],
'8':[14,'M7 10C-3 6 1 -1 8 0C14 0 16 6 7 10C-3 13 -.2 20 7 20C14 20 17 13 7 10'],
'9':[14,'M13 6C12 -3 -1 -2 1 7C2 15 13 12 13 6C13 13 9 20 3 20'],
'€':[15,'M14 2C-1 -9 -3 28 14 18M0 8H10M0 12H9'],
' ':[7,'']
}
const met = { 'É': ['E', 'M5 -3.5L10 -7'], 'È': ['E', 'M2 -7L6 -3.5'], 'Ë': ['E', 'M3 -4v.4M9 -4v.4'], 'Á': ['A', 'M7 -4L12 -7.5'], 'Í': ['I', 'M1 -3.5L5 -7'], 'Ï': ['I', 'M-2 -4v.4M4 -4v.4'], 'Ó': ['O', 'M6 -3.5L11 -7'] };
for (const [k, [basis, extra]] of Object.entries(met)) glyph[k] = [glyph[basis][0], glyph[basis][1] + extra];
glyph["'"] = glyph['’'];

function woord(w) {
  let x = 0, d = '';
  for (const ch of w) {
    const g = glyph[ch] || glyph['?'];
    d += `<path transform="translate(${x.toFixed(1)} 0)" d="${g[1]}"/>`;
    x += g[0] + 4.3;
  }
  const b = x - 4.3 + 10;
  return `<svg viewBox="-3 -9 ${b.toFixed(1)} 35" style="width:${(b * .042).toFixed(3)}em" aria-hidden="true"><g transform="skewX(-8)">${d}</g></svg>`;
}

/** Zet tekst in striplettering. Schermlezers krijgen de gewone tekst. */
export function letter(el, tekst = el.textContent) {
  tekst = tekst.trim().replace(/\.\.\./g, '…');
  const gewoon = document.createElement('span');
  gewoon.className = 'sr';
  gewoon.textContent = tekst;
  const lijn = document.createElement('span');
  lijn.className = 'letters';
  lijn.setAttribute('aria-hidden', 'true');
  lijn.innerHTML = tekst.toUpperCase().split(/\s+/).map(woord).join(' ');
  el.replaceChildren(gewoon, lijn);
}
export const letterAlles = (wortel = document) => wortel.querySelectorAll('[data-letter]').forEach(e => letter(e));
