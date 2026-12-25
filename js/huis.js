// De oogjes kijken met je vinger of muis mee.
const ogen = [...document.querySelectorAll('.oog')].map(g => ({ g, c: g.firstElementChild, ver: g.closest('#logo') ? 21 : 22 }));
function kijk(x, y) {
  for (const { g, c, ver } of ogen) {
    const svg = g.ownerSVGElement, r = svg.getBoundingClientRect(), s = r.width / svg.viewBox.baseVal.width;
    const dx = x - (r.x + c.cx.baseVal.value * s), dy = y - (r.y + c.cy.baseVal.value * s), d = Math.hypot(dx, dy) || 1, n = Math.min(ver, d / s) / d;
    g.style.transform = `translate(${dx * n}px,${dy * n}px)`;
  }
}
kijk(innerWidth * 2, innerHeight / 3);
for (const soort of ['pointermove', 'pointerdown']) addEventListener(soort, e => kijk(e.clientX, e.clientY), { passive: true });
const knipper = el => { el.classList.add('knipper'); setTimeout(() => el.classList.remove('knipper'), 170); };
const logo = document.getElementById('logo'), schets = document.getElementById('schets');
logo.onclick = () => knipper(logo);
const zinnen = ['Nog niet af!', 'Mijn neus moet nog!', 'Hé, dat kietelt!', 'Niet spieken!']; let i = 0;
schets.onclick = () => { knipper(schets); document.getElementById('roep').textContent = zinnen[i++ % zinnen.length]; };
