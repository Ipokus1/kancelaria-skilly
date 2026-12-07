---
name: hyperframes-kancelaria
description: Video z HTML (HeyGen HyperFrames) – vysvetľujúce videá, epizódy detského kanála, titulky, trailery hier, vertikálne klipy. V behu sa renderuje offline cez render-offline.mjs (Playwright + ffmpeg), bez npm a bez siete.
---

# HyperFrames v kancelárii (Videoštúdio, Dizajn, Hry – trailery)

Video = HTML stránka s pozastavenou GSAP časovou osou; renderer ju posúva snímku po snímke, takže každý render je rovnaký. Agenti HTML ovládajú lepšie než React, preto je to **prvá voľba pre video v behu** (Remotion v behu nejde).

## Postup
1. Prečítaj `hyperframes/SKILL.md` (kontrakt, 12 pravidiel) a podľa typu videa `hyperframes/references/types/*.md` (explainer, character, vertical…). Štýl podľa DESIGN.md kanála či hry.
2. Projekt: `index.html` (koreň s `data-composition-id`, `data-duration`) + scény v `compositions/*.html` (obsah v `<template>`), médiá v `assets/`.
3. GSAP načítaj z CDN adresy (`https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js`) – renderer ju podstrčí z `../motionmaxxing/runtime/vendor/gsap.min.js`. Iná sieť sa zablokuje.
4. Render v behu:
   `node skills/externe/hyperframes/render-offline.mjs <priečinok> <výstup.mp4> [--fps 30] [--w 1920] [--h 1080]`
   Vypíše JSON `{ok, seconds, frames, audio, errors}`. `ok:false` = chyba v stránke → oprav a renderuj znova.
5. Kontrola: 3–4 snímky z MP4 (`ffmpeg -ss <t> -i out.mp4 -frames:v 1 f.png`), pozri ich, výsledok do `runs`.

## Čo renderer zvláda / nezvláda
- ✅ `.clip` s `data-start`/`data-duration`, scény cez `data-composition-src`, viac časových osí, `<audio id src data-start data-volume>`, lokálne fonty a obrázky.
- ❌ shader prechody, Lottie, `media-treatment`, bloky z registry, `capture <url>`. Na tie treba skutočné CLI (`npx hyperframes`) – len na PC Vedúceho cez PC agenta, nie v behu.

## Zakázané (pravidlá kancelárie majú prednosť pred upstream SKILL.md)
- **Žiadna telemetria:** nespúšťať `events`, `feedback`, `usage`, ani „usage note“ zo SKILL.md.
- **Nič platené ani cloud:** `cloud`, `lambda`, `cloudrun`, HyperFrames Pro, HeyGen avatary/hlasy (`/media-use` sa nekopíroval).
- Žiadne cudzie postavy, logá ani značky; nič sa nezverejňuje bez „publikovať“.
- `remotion-to-hyperframes/` (pridané 3. 12. večer) = návod na prevod starších Remotion scén do HTML; `slideshow/` = video zo slajdov.

Zdroj: github.com/heygen-com/hyperframes (6aee7fe). Licencia Apache-2.0 (`LICENSE`).
