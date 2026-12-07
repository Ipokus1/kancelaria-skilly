---
name: chimera-vocal-synth
description: Videoštúdio – spev, hovorené slovo a beatbox z fyzikálneho modelu hlasu (CHIMERA, MIT). Použi, keď epizóda potrebuje pesničku alebo hlas postavičky a stačí angličtina (slovenčina len cez IPA, neoverené).
---

# CHIMERA – syntetizér hlasu (pre Videoštúdio)

Zdroj: https://github.com/jamesondh/chimera-vocal-synth (pripnutý commit v `ZDROJ.txt`, licencia MIT).
Kód sa sem nekopíruje (je to celá aplikácia v Ruste a TypeScripte). Tento súbor je návod, ako ju použiť.

## Čo vie
- Fyzikálny model hlasu (pľúca, hlasivky, hrdlo, ústa), žiadne nahrávky ani neurónové siete, takže výstup je vlastný a bez cudzích práv.
- **Speak**: anglický text, turečtina, alebo IPA.
- **Sing**: napíšeš slová a zaspieva ich na melódiu podľa nálady (tempo a tónina nastaviteľné); jazyky textu piesne: EN, TR, KO, JA, RU.
- **Beatbox**, hlasy zvierat (vták, tuleň…), mužské, ženské aj **detské** telo hlasu.
- Video 9:16 so 3D hlavou, ktorá spieva.

## Ako ho použiť
1. **Webová appka** (najjednoduchšie): https://chimera.audio – Sára (yt_zvuk) pripraví text a nastavenia, Vedúci alebo agent s prehliadačom (Playwright) vyrenderuje a stiahne zvuk.
2. **CLI v behu** (len ak prostredie má sieť na stiahnutie závislostí Rustu):
   ```sh
   git clone --depth 1 https://github.com/jamesondh/chimera-vocal-synth && cd chimera-vocal-synth
   git checkout <commit zo ZDROJ.txt>
   cargo run --release -p chimera-cli -- render song|speech|text|notes|beatbox …
   ```
   Pred spustením platí pravidlo BEZPEČNÉ SKILLY (pripnutý commit, beh na kópii, žiadne tajomstvá).

## Obmedzenia (napísať do reportu, nie zamlčať)
- **Slovenčina nie je podporovaná.** Dá sa skúsiť cez IPA, ale výslovnosť je neoverená – pred použitím v SK verzii epizódy musí Vedúci vypočuť ukážku.
- Znie syntetizovane (zámerne „spievajúci robot“ predvoľba je k dispozícii) – vhodné na pesničky postavičiek, nie na rozprávača.
- Licencia MIT platí na kód; melódie a texty piesní musia byť naše vlastné.
