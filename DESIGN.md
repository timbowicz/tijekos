# Vormgeving

De site is een Torpedo-stripboek: papier, zwarte kaders met een goot ertussen, tekst in ballonnen en op gele borden. Nieuwe onderdelen komen uit het tekenwerk van de strips, niet uit iconen of stockbeeld.

- **Kleuren** (`:root` in `stijl.css`): inkt `#0b1830`, papier `#fff2d6`, goud `#ffce14`, rood `#f53923`, turkoois `#19c4ce`, vacht `#bd6130`. Witte tekst alleen op `#d9240f` of donkerder.
- **Letters**: ballonnen en borden met `data-letter` (de lijnletters uit de strips, `js/letters.js`). Koppen `.klap` in Poppins 700. Lopende tekst Lexend, minimaal 15px.
- **Vorm**: lijn 3px, goot 14px (10px op telefoon), rechte hoeken, harde schaduw. Rond is alleen voor ballonnen, knoppen in beeld en de tv.
- **Beweging**: veert (`--veer`) zoals een kangoeroe. Beweging komt door een tik. `prefers-reduced-motion` zet alles stil.
- **Toon**: kort, grappig, voor kinderen van 10. Grappen komen zoveel mogelijk uit de strips zelf.
