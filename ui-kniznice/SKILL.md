---
name: ui-kniznice
description: Použi, keď do appky kancelárie, hry, webu alebo videa pridávaš ikony, animácie, štýly alebo hotové komponenty – Lucide, Motion, Tailwind CSS, shadcn/ui, Magic UI. Hovorí, ktorú knižnicu kde smieš a ako ju pripojiť.
---

# Knižnice rozhrania kancelárie

Zapojené 26. 11. 2026 (Vedúci). Všetky sú bezplatné a open source. Verzie sú zafixované – nepoužívaj `@latest`.

**Dôležité pre appku kancelaria-app:** je to jeden súbor `index.html` s `<script type="module">`, bez Reactu a bez build kroku. Preto sa do nej hodia len knižnice, ktoré fungujú ako čisté ES moduly (Lucide, Motion). Nič nepridávaj „do zásoby“ – knižnicu načítaj až vtedy, keď ju konkrétna zmena použije.

| Knižnica | Na čo | Užitočnosť | Kde |
|---|---|---|---|
| Lucide 1.81.0 | čisté ikony | 80 % | appka, hry, weby, videá |
| Motion 14.14.0 | plynulé animácie | 80 % | appka (mapa práce, prechody, postavičky), hry, videá |
| Tailwind CSS 4.3.5 | štýlovanie triedami | 70 % | nové samostatné stránky a hry, React projekty; **nie** do `index.html` appky |
| shadcn/ui | hotové komponenty ako kód | 70 % | len React projekty (napr. Remotion videá, budúce React appky) |
| Magic UI | animované efektné komponenty | 60 % | len React projekty; **len bezplatné komponenty**, nič z Pro |

## Lucide (ikony)
V appke: `import { createIcons, Home, Settings } from 'https://cdn.jsdelivr.net/npm/lucide@1.81.0/+esm';` a v HTML `<i data-lucide="home"></i>`, potom `createIcons({ icons: { Home, Settings } })`. Importuj len ikony, ktoré naozaj používaš. Alternatíva bez knižnice: skopíruj SVG ikony z https://lucide.dev priamo do HTML. V React projektoch `lucide-react`.

## Motion (animácie)
V appke: `import { animate, stagger, inView } from 'https://cdn.jsdelivr.net/npm/motion@14.14.0/+esm';` napr. `animate('.karta', { opacity: [0, 1], y: [8, 0] }, { duration: 0.25 })`.
Pravidlá: animácia vysvetľuje zmenu (otvorenie, prepnutie vedúceho, potvrdenie), nie dekoruje; rešpektuj `prefers-reduced-motion`; na mobile max. 300 ms pri prechodoch. V React projektoch `motion/react`.

## Tailwind CSS
Do `index.html` appky ho nepridávaj – appka má vlastné CSS a Tailwind by sa s ním bil. Na rýchly prototyp samostatnej stránky: `<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5"></script>` (len na náhľad). Na ostrý projekt s build krokom: `npm i tailwindcss@4.3.5 @tailwindcss/vite`.

## shadcn/ui
Len v React projektoch s build krokom: `npx shadcn@latest init` a potom `npx shadcn@latest add button dialog ...`. Komponenty sa skopírujú do projektu ako vlastný kód. Pre appku kancelárie slúži len ako **vzor** (rozmiestnenie, stavy tlačidiel, dialógy), nie ako knižnica.

## Magic UI
Len v React projektoch: `npx shadcn@latest add "https://magicui.design/r/<komponent>"`. Používaj výhradne bezplatné komponenty – Magic UI Pro je platené, to kancelária nekupuje. Hodí sa na neónový HUD štýl „živej práce“ a do videí v Remotion.

## Bezpečnosť a kvalita
- Knižnice len z oficiálneho npm/jsDelivr s presnou verziou. Žiadne neznáme balíky s podobným názvom.
- Pri zmene verzie over, že appka beží (skill `agent-browser`), a zvýš verziu cache v `sw.js`.
- Dizajnové rozhodnutia rieš so skillmi `impeccable` a `frontend-design`.
