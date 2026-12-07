---
name: agent-skills-kancelaria
description: Disciplína pri programovaní (Addy Osmani) – /spec → /planning → /build → /test → /review. Pre nové appky, väčšie funkcie a hry, aby linky nerobili veci naslepo.
---

# Agent Skills v kancelárii

Postup vývoja v krokoch: najprv zadanie (SPEC.md), potom plán po malých úlohách, potom stavba po kúskoch s testom a commitom za každý kúsok.

## Kedy
- **Nová appka alebo produkt**, **nová väčšia funkcia appky kancelárie**, **nová hra** → celý postup.
- Drobná oprava → stačí Ponytail, tento postup netreba.

## Postup (príkazy sú v `commands/*.toml`, skilly v `skills/`)
1. `/spec` → `skills/spec-driven-development` – SPEC.md v koreni projektu. Otázky na Vedúceho idú do `decisions` (možnosti, odporúčaná prvá), nehádať.
2. `/planning` → `skills/planning-and-task-breakdown` – `tasks/plan.md`; kroky zapísať aj do poľa `steps` karty projektu.
3. `/build` → `skills/incremental-implementation` + `test-driven-development` – jeden kúsok = test, kód, commit na **vetve**. Režim `auto` len keď je SPEC schválený.
4. `/test`, `/review`, `/code-simplify` → `code-review-and-quality`, `code-simplification`.
5. Zasekne sa → `debugging-and-error-recovery`; nevratný krok → `doubt-driven-development` a STOP do `decisions`.

## Pravidlá kancelárie majú prednosť
- „Čakať na súhlas používateľa“ v pôvodných návodoch = `decisions` v appke; beh medzitým robí inú vratnú prácu.
- Zlúčenie do main len po Playwright snímkach a Impeccable (centrála) a pri appke po áno v karte Schválenie.
- Odkazy na skilly, ktoré sme nekopírovali (napr. `context-engineering`), preskoč. Skripty (`scripts/`) a hooky sa nekopírovali.

Zdroj a commit: `ZDROJ.txt`. Licencia MIT.
