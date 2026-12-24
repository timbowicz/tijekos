// Raket rent, jij springt.
const plaat = n => { const i = new Image(); i.src = new URL(`../beeld/${n}.webp?v=3`, import.meta.url); return i; };
const INKT = '#0b1830', H = 400, GROND = 330, DUUR = 24;

export function maakRace(doek, geluid, einde) {
  const c = doek.getContext('2d'), p = {}; let W = 860, frame = 0, vorig = 0, s = null;
  const laad = () => { for (const n of ['raket-ren', 'slak', 'gerrit', 'tom']) p[n] ??= plaat(n); };
  function maat() {
    const b = doek.clientWidth || 860; W = b < 560 ? 480 : 860;
    const dpr = Math.min(2, devicePixelRatio || 1), sch = b / W;
    doek.style.aspectRatio = `${W}/${H}`; doek.width = b * dpr; doek.height = b * H / W * dpr; c.setTransform(sch * dpr, 0, 0, sch * dpr, 0, 0);
  }
  const nieuw = () => ({ t: 0, x: 0, y: 0, vy: 0, levens: 3, veilig: 0, dingen: [], volgende: 1.6, sterren: [], klaar: false, wacht: 0 });
  const px = () => W < 600 ? 70 : 120;
  function spring() { if (s && !s.klaar && s.y === 0) { s.vy = 760; geluid.spring(); } }

  function stap(dt) {
    s.t += dt; const v = 290 + s.t * 5; if (!s.klaar) s.x += v * dt;
    if (s.y > 0 || s.vy > 0) { s.vy -= 2050 * dt; s.y = Math.max(0, s.y + s.vy * dt); if (s.y === 0) s.vy = 0; }
    s.veilig = Math.max(0, s.veilig - dt);
    s.sterren = s.sterren.filter(z => (z.t += dt) < .7);
    if (s.klaar) { s.wacht += dt; if (s.wacht > 1.1) { const w = s.levens > 0; s.uit = true; einde(w); } return; }
    if (s.t > s.volgende && s.t < DUUR - 2.6) {
      const soort = ['steen', 'gerrit', 'appel', 'tom'][Math.random() * 4 | 0];
      const [b, h] = { steen: [54, 38], gerrit: [88, 45], appel: [38, 40], tom: [56, 48] }[soort];
      s.dingen.push({ soort, b, h, x: s.x + W + 40, eigen: soort === 'appel' ? 40 : 0 });
      s.volgende = s.t + 1.35 + Math.random() * 1.1;
    }
    for (const d of s.dingen) {
      d.x -= d.eigen * dt; const x = d.x - s.x + px();
      if (!d.raak && !s.veilig && x < px() + 34 && x + d.b > px() - 14 && s.y < d.h - 12) {
        d.raak = true; s.levens--; s.veilig = 1.3; s.sterren.push({ t: 0 }); geluid.dunk(); if (!s.levens) s.klaar = true;
      }
    }
    s.dingen = s.dingen.filter(d => d.x - s.x > -260);
    if (s.t >= DUUR) { s.klaar = true; s.gehaald = true; }
  }
  const ovaal = (x, y, a, b, k, l = 3) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fillStyle = k; c.fill(); if (l) { c.lineWidth = l; c.strokeStyle = INKT; c.stroke(); } };
  const beeld = (i, x, y, b, h) => { if (i?.complete && i.naturalWidth) c.drawImage(i, x, y, b, h); };
  // Zes tekeningen naast elkaar: Raket rent echt, in de maat van de grond.
  const RB = 129, RH = 140;
  function raket(n, x, y) { const i = p['raket-ren']; if (!i?.complete || !i.naturalWidth) return; const b = i.naturalWidth / 6; c.drawImage(i, b * n, 0, b, i.naturalHeight, x, y, RB, RH); }
  function tafelberg(x, s1) { c.beginPath(); c.moveTo(x, 272); c.bezierCurveTo(x + 14 * s1, 212, x + 40 * s1, 206, x + 90 * s1, 208); c.bezierCurveTo(x + 150 * s1, 200, x + 215 * s1, 204, x + 240 * s1, 272); c.closePath(); c.fillStyle = '#d2502a'; c.fill(); c.lineWidth = 3; c.strokeStyle = INKT; c.stroke(); c.lineWidth = 2; for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(x + (24 + i * 28) * s1, 222); c.lineTo(x + (20 + i * 29) * s1, 256); c.stroke(); } }
  function teken() {
    const x = s?.x || 0; c.clearRect(0, 0, W, H); c.fillStyle = '#05b9f0'; c.fillRect(0, 0, W, H);
    c.save(); c.translate(W * .72, 100); for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); c.beginPath(); c.moveTo(0, 0); c.lineTo(900, -70); c.lineTo(900, 70); c.closePath(); c.fillStyle = '#3fd0f7'; c.fill(); } ovaal(0, 0, 46, 46, '#fff6c8'); c.restore();
    for (let i = 0; i < 4; i++) { const wx = ((i * 330 - x * .08) % 1320 + 1320) % 1320 - 160; for (const [a, b, r] of [[0, 0, 26], [28, -10, 32], [60, 0, 24]]) ovaal(wx + a, 74 + i % 2 * 44 + b, r, r * .72, '#fff', 0); }
    for (let i = 0; i < 4; i++) tafelberg(((i * 420 - x * .22) % 1680 + 1680) % 1680 - 320, i % 2 ? .8 : 1.15);
    c.fillStyle = '#e8683a'; c.fillRect(0, 270, W, 140); c.lineWidth = 3; c.strokeStyle = INKT; c.beginPath(); c.moveTo(0, 270); c.lineTo(W, 270); c.stroke();
    c.fillStyle = '#d2502a'; c.fillRect(0, GROND + 14, W, 80);
    for (let i = 0; i < 9; i++) { const gx = ((i * 173 - x) % 1557 + 1557) % 1557 - 60, gy = 292 + (i * 37) % 96; if (i % 2) { c.lineWidth = 3; c.strokeStyle = '#7a5a08'; for (let k = -3; k < 4; k++) { c.beginPath(); c.moveTo(gx, gy); c.quadraticCurveTo(gx + k * 5, gy - 16, gx + k * 9, gy - 22 + Math.abs(k) * 3); c.stroke(); } } else ovaal(gx, gy, 9, 4, '#8d2f14', 2); }
    if (!s) { beeld(p.slak, W - 160, GROND - 84, 88, 96); raket(0, px() - 50, GROND - 120); return; }
    const fx = px() + (DUUR - s.t) * 380 + 70;
    if (fx < W + 80) { c.fillStyle = '#fff'; c.fillRect(fx, GROND + 6, 16, 64); c.fillStyle = INKT; c.fillRect(fx + 20, 130, 8, 212); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? INKT : '#fff'; c.fillRect(fx + 28 + i * 16, 132 + j * 15 + Math.sin(s.t * 6 + i) * 4, 16, 15); } beeld(p.slak, fx + 44, GROND - 76, 80, 88); }
    for (const d of s.dingen) {
      const dx = d.x - x + px(), dy = GROND + 10 - d.h; if (d.raak) c.globalAlpha = .45;
      if (d.soort === 'steen') { c.beginPath(); c.moveTo(dx, dy + d.h); c.lineTo(dx + 8, dy + 12); c.lineTo(dx + 24, dy); c.lineTo(dx + 44, dy + 8); c.lineTo(dx + 54, dy + d.h); c.closePath(); c.fillStyle = '#a63c1c'; c.fill(); c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = INKT; c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.moveTo(dx + 24, dy + 8); c.lineTo(dx + 20, dy + 22); c.lineTo(dx + 30, dy + 30); c.stroke(); }
      else if (d.soort === 'appel') { c.save(); c.translate(dx + 19, dy + 22); c.rotate(-s.t * 7); ovaal(0, 0, 18, 17, '#e3210f', 4); ovaal(-6, -6, 4, 5, '#ffb3a6', 0); c.lineWidth = 4; c.beginPath(); c.moveTo(0, -15); c.lineTo(4, -25); c.stroke(); c.restore(); }
      else beeld(p[d.soort], dx, dy, d.b, d.h);
      c.globalAlpha = 1;
    }
    const pas = s.y || s.klaar ? 0 : Math.floor(s.x / 32) % 6;
    c.globalAlpha = .35; ovaal(px() + 6, GROND + 12, 44 - s.y * .12, 7, INKT, 0); c.globalAlpha = 1;
    if (!s.klaar && !s.y) for (let i = 0; i < 3; i++) ovaal(px() - 52 - i * 20 - (s.t * 90 + i * 9) % 22, GROND + 2 - i * 3, 11 - i * 2, 9 - i * 2, '#fff2d6', 2.5);
    if (!(s.veilig && (s.t * 14 | 0) % 2)) { c.save(); c.translate(px() + 6, GROND + 12 - s.y); c.rotate(s.klaar && !s.gehaald ? .9 : s.y ? -s.vy / 5200 : 0); raket(pas, -58, -RH); c.restore(); }
    c.font = '700 54px Poppins,sans-serif'; c.lineJoin = 'round';
    const roep = (t, tx, ty) => { c.textAlign = 'center'; c.lineWidth = 12; c.strokeStyle = INKT; c.strokeText(t, tx, ty); c.fillStyle = '#ffce14'; c.fillText(t, tx, ty); };
    for (const z of s.sterren) roep('DUNK!', px() + 90, 180 - z.t * 40);
    if (s.gehaald) roep('FINISH!', W / 2, 90);
    c.fillStyle = '#fffff6'; c.fillRect(16, 16, W - 150, 20); c.fillStyle = '#ffce14'; c.fillRect(16, 16, (W - 150) * Math.min(1, s.t / DUUR), 20); c.lineWidth = 3; c.strokeStyle = INKT; c.strokeRect(16, 16, W - 150, 20);
    for (let i = 0; i < 3; i++) { const hx = W - 106 + i * 36; ovaal(hx, 26, 13, 12, i < s.levens ? INKT : '#ffffff55'); if (i < s.levens) ovaal(hx - 4, 21, 4, 3, '#fff', 0); }
  }
  function lus(nu) {
    const dt = Math.min(.034, (nu - vorig) / 1000 || 0); vorig = nu; stap(dt); teken();
    if (!s.uit) frame = requestAnimationFrame(lus);
  }
  doek.addEventListener('pointerdown', e => { e.preventDefault(); doek.focus({ preventScroll: true }); spring(); });
  doek.addEventListener('keydown', e => { if ([' ', 'ArrowUp', 'Enter'].includes(e.key)) { e.preventDefault(); if (!e.repeat) spring(); } });
  addEventListener('resize', () => { if (doek.clientWidth) { maat(); teken(); } });
  return {
    toon() { laad(); s = null; maat(); teken(); Object.values(p).forEach(i => i.decode?.().then(() => !s && teken()).catch(() => {})); },
    start() { cancelAnimationFrame(frame); laad(); maat(); s = nieuw(); vorig = performance.now(); frame = requestAnimationFrame(lus); },
    stop() { cancelAnimationFrame(frame); s = null; },
    // Stand voor tests: hoe ver is het eerstvolgende ding weg?
    stand: () => s && { t: s.t, levens: s.levens, y: s.y, ding: Math.min(...s.dingen.filter(d => !d.raak).map(d => d.x - s.x).filter(v => v > -20), 9999) },
  };
}
