// Versleutelt alles uit geheim-bron/ naar geheim/. Draai: node bouw/versleutel.mjs
// De codewoorden staan in geheim.json. Dat bestand en geheim-bron/ staan in .gitignore en mogen nooit online.
import { webcrypto as c, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
const wortel = new URL('..', import.meta.url).pathname;
const g = JSON.parse(readFileSync(wortel + 'geheim.json', 'utf8'));
const gelijk = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const b64 = b => Buffer.from(b).toString('base64');
const uit = wortel + 'geheim/';
rmSync(uit, { recursive: true, force: true }); mkdirSync(uit);
async function dicht(sleutel, data) {
  const iv = randomBytes(12), k = await c.subtle.importKey('raw', sleutel, 'AES-GCM', false, ['encrypt']);
  return [iv, Buffer.from(await c.subtle.encrypt({ name: 'AES-GCM', iv }, k, data))];
}
async function schrijf(sleutel, data) {
  const naam = randomBytes(8).toString('hex') + '.bin';
  writeFileSync(uit + naam, Buffer.concat(await dicht(sleutel, data)));
  return naam;
}
const sleutels = { spel: randomBytes(32), code: randomBytes(32) }, inhoud = {};
for (const soort of ['spel', 'code']) {
  const lijst = [];
  for (const x of g.inhoud[soort]) lijst.push({ titel: x.titel, type: x.type || 'image/webp', bestand: await schrijf(sleutels[soort], readFileSync(`${wortel}geheim-bron/${soort}/${x.bron}`)) });
  inhoud[soort] = await schrijf(sleutels[soort], Buffer.from(JSON.stringify(lijst)));
}
const zout = randomBytes(16), rondes = 600000, sloten = [];
async function slot(woord, wat) {
  const ruw = await c.subtle.importKey('raw', Buffer.from(gelijk(woord)), 'PBKDF2', false, ['deriveBits']);
  const [iv, data] = await dicht(await c.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: zout, iterations: rondes }, ruw, 256), Buffer.from(JSON.stringify(wat)));
  sloten.push({ iv: b64(iv), data: b64(data) });
}
for (const w of g.codewoorden) await slot(w, { spel: b64(sleutels.spel), code: b64(sleutels.code) });
for (const w of g.raadsel) await slot(w, { spel: b64(sleutels.spel) });
writeFileSync(uit + 'slot.json', JSON.stringify({ zout: b64(zout), rondes, sloten, inhoud }));
console.log('Klaar:', sloten.length, 'sloten,', g.inhoud.spel.length + g.inhoud.code.length, 'bestanden');
