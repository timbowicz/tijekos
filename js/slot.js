// Het slot op de buidel. De geheime strips staan versleuteld online (AES-GCM).
// Zonder codewoord of raadselantwoord is er dus echt niets te zien, ook niet in de broncode.
const map = new URL('../geheim/', import.meta.url);
const van64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const gelijk = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');

const NAAM = 'torpedo-buidel';
export function lees() { try { return JSON.parse(localStorage.getItem(NAAM)) || {}; } catch { return {}; } }
export function bewaar(deel) {
  const nu = { ...lees(), ...deel };
  try { localStorage.setItem(NAAM, JSON.stringify(nu)); } catch {}
  return nu;
}

let slot;
const haalSlot = () => slot ??= fetch(new URL('slot.json', map), { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error('slot'); return r.json(); }).catch(e => { slot = null; throw e; });

/** Geeft { spel, code } met sleutels terug, of null als het antwoord fout is. Gooit een fout als er geen internet is. */
export async function probeer(antwoord) {
  const s = await haalSlot();
  const ruw = await crypto.subtle.importKey('raw', new TextEncoder().encode(gelijk(antwoord)), 'PBKDF2', false, ['deriveKey']);
  const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: van64(s.zout), iterations: s.rondes }, ruw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  for (const x of s.sloten) {
    try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: van64(x.iv) }, k, van64(x.data)))); } catch {}
  }
  return null;
}
async function open(bestand, sleutel) {
  const r = await fetch(new URL(bestand, map)); if (!r.ok) throw Error(bestand);
  const b = new Uint8Array(await r.arrayBuffer());
  const k = await crypto.subtle.importKey('raw', van64(sleutel), 'AES-GCM', false, ['decrypt']);
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, k, b.subarray(12));
}
export const inhoud = async (soort, sleutel) => JSON.parse(new TextDecoder().decode(await open((await haalSlot()).inhoud[soort], sleutel)));
const klaar = new Map();
export function plaatje(bestand, sleutel, type = 'image/webp') {
  if (!klaar.has(bestand)) klaar.set(bestand, open(bestand, sleutel).then(b => URL.createObjectURL(new Blob([b], { type }))).catch(e => { klaar.delete(bestand); throw e; }));
  return klaar.get(bestand);
}
