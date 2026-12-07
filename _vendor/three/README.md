# three.js – lokálna kópia pre behy kancelárie

**Prečo:** behy kancelárie nemajú prístup na npm ani CDN (unpkg, jsdelivr, cdnjs sú zablokované – zlyhalo to už 22. 11. 2026 v Tvorbe). GitHub funguje, preto je three.js tu.

| Verzia | Kto ju potrebuje | Commit mrdoob/three.js | Licencia |
|---|---|---|---|
| `r169/` (0.169.0) | `diorama`, `img2threejs` | 37d6f28 | MIT |
| `r187/` (0.187.0) | `papercraft` | 7e89746 | MIT |

Obsah: `three.module.js` (r187 aj `three.core.js`) a `jsm/` = `examples/jsm` (addony: OrbitControls, loadery, postprocessing…). Vynechané sú len veľké dekodéry `jsm/libs/basis`, `draco`, `ammo` (vlastné modely ich nepotrebujú).

## Použitie v behu
1. Skopíruj priečinok verzie vedľa svojej stránky, napr. `vendor/three/r169/`.
2. V HTML namiesto CDN použi import mapu:
   ```html
   <script type="importmap">{"imports":{
     "three": "./vendor/three/r169/three.module.js",
     "three/addons/": "./vendor/three/r169/jsm/",
     "three/examples/jsm/": "./vendor/three/r169/jsm/"
   }}</script>
   ```
3. Alebo bez úpravy šablóny: v Playwright teste presmeruj CDN na lokálny súbor
   (`page.route('https://unpkg.com/three@0.169.0/**', r => r.fulfill({ path: <lokálny súbor> }))`, rovnako pre `cdn.jsdelivr.net/npm/three@0.187.0/**`).
4. Hotový výstup pre Vedúceho (artefakt, hra) môže zostať na CDN – jeho prehliadač CDN načíta. Lokálna kópia je pre stavbu a test v behu.

## Hotový test bez siete
`node vendor/three/test-offline.mjs <koreň stránky> <cesta k html> <vendor/three/rXXX> <snimka.png>` – otvorí stránku v predinštalovanom Chrome, CDN three.js presmeruje na túto kópiu, ostatný internet zablokuje a vypíše veľkosť canvasu a chyby.
Overené 26. 11. 2026: `papercraft/assets/templates/popup-3d/index.html` s r187 → canvas 1280×720, 0 chýb.
