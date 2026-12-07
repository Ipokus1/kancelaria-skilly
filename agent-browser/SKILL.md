---
name: agent-browser
description: Použi na kontrolu appky kancelárie, hry alebo webu v skutočnom prehliadači po každej zmene – otvoriť stránku, prekliknúť ju, urobiť snímky na mobile aj PC, nájsť chyby (QA) pred zlúčením do main.
---

# agent-browser – agent otvorí stránku a skontroluje ju

Zapojené do kancelárie 26. 11. 2026 (Vedúci). Užitočnosť pre kanceláriu: 85 %.
Pôvod: https://github.com/vercel-labs/agent-browser (Apache 2.0), CLI v Ruste cez Chrome/CDP.

## Inštalácia (raz za beh)
```bash
npm i -g agent-browser && agent-browser install
agent-browser skills get core    # skutočný návod k nainštalovanej verzii – prečítaj pred prvým príkazom
```
Ak inštalácia neprejde (sieť, oprávnenia), nezháňaj ju inou cestou. Kontrolu urob nástrojmi, ktoré beh má (Playwright/Chromium, ak je k dispozícii), a v reporte uveď, že agent-browser nebol dostupný.

## Kontrola appky kancelaria-app (pred zlúčením do main)
Povinná kontrola podľa centrály je Playwright CLI (`skills/externe/playwright-cli/` v Ipokus1/centrala) + Impeccable `/audit` a `/polish`. agent-browser je rovnocenná záloha, keď Playwright CLI nejde nainštalovať, alebo na rýchle prekliknutie. Postup je rovnaký:
1. Otvor nasadený náhľad alebo lokálne `index.html` (`npx serve .` alebo `python3 -m http.server`).
2. Snímky v šírke **390 px (iPhone)** a **1440 px (PC)**: Domov, Kancelária, Schválenie, Prehľad, Viac.
3. Over: nič nepretŕča, žiadna chyba v konzole, spodná lišta funguje, chat sa dá písať.
4. Výsledok (OK / chyby so snímkou) zapíš do reportu behu.

## Bezpečnosť
- Prihlasovacie údaje Vedúceho nikdy nezadávaj ani neukladaj. Kontroluj len to, čo ide bez prihlásenia, alebo testovací účet, ak existuje.
- Žiadne nákupy, registrácie ani odosielanie formulárov na cudzích weboch (platí pravidlo webCitanie – len čítanie).
- Funkcie pre Slack, Electron a cloudové prehliadače z `skills list` nepoužívaj.
