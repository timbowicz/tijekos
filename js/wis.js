// Opnieuw beginnen: wist de gehaalde spelletjes en de codezin op dit apparaat.
import { bewaar, lees } from './slot.js';
const $ = id => document.getElementById(id);
export function toonWis() { const s = lees(); $('wis').hidden = !(s.sleutels || Object.keys(s.proef || {}).length); }
export function maakWis(klaar) {
  const vraag = open => { $('wis-vraag').hidden = open; $('wis-zeker').hidden = !open; (open ? $('wis-nee') : $('wis-vraag')).focus(); };
  $('wis-vraag').onclick = () => vraag(true);
  $('wis-nee').onclick = () => vraag(false);
  $('wis-ja').onclick = () => { bewaar({ sleutels: null, proef: null }); klaar(); };
  toonWis();
}
