# Vormgeving

## TijJeKoS (voorpagina, `huis.css`)

Het merk boven alle strips: van potlood via inkt naar kleur. Elke reeks houdt daaronder een eigen stijl.

- **Kleuren**: papier `#fefaf3`, inkt `#000`, oranje `#ff7a00`, geel `#ffd800`, turkoois `#08e4d8`, grijs potlood `#8a8a88`. Oranje is de actiekleur, altijd met zwarte tekst.
- **Logo**: `beeld/tijjekos.webp` (zonder pupillen, die beweegt `js/huis.js`), `tijjekos-klein.webp` (compleet), `icoon-tjk.png` (ij met oogjes).
- **Vorm**: scheve zwarte vakken, potloodarcering, doorgeschoten hoeklijnen. Koppen Poppins 700, tekst Lexend.

## Torpedo (`torpedo/` en `buidel/`, `stijl.css`)

Dit deel is een Torpedo-stripboek: papier, zwarte kaders met een goot ertussen, tekst in ballonnen en op gele borden. Nieuwe onderdelen komen uit het tekenwerk van de strips, niet uit iconen of stockbeeld.

- **Kleuren** (`:root` in `stijl.css`): inkt `#0b1830`, papier `#fff2d6`, goud `#ffce14`, rood `#f53923`, turkoois `#19c4ce`, vacht `#bd6130`. Witte tekst alleen op `#d9240f` of donkerder.
- **Letters**: ballonnen en borden met `data-letter` (de lijnletters uit de strips, `js/letters.js`). Koppen `.klap` in Poppins 700. Lopende tekst Lexend, minimaal 15px.
- **Vorm**: lijn 3px, goot 14px (10px op telefoon), rechte hoeken, harde schaduw. Rond is alleen voor ballonnen, knoppen in beeld en de tv.
- **Beweging**: veert (`--veer`) zoals een kangoeroe. Beweging komt door een tik. `prefers-reduced-motion` zet alles stil.
- **Toon**: kort, grappig, voor kinderen van 10. Grappen komen zoveel mogelijk uit de strips zelf.
