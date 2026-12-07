---
name: ponytail-kancelaria
description: Šetrenie tokenov pri programovaní – najmenšia úplná zmena, menej kódu, test pri netriviálnej logike. Pre Appku, Produkty a Hry pri každej úlohe s kódom.
---

# Ponytail v kancelárii

„Lenivý seniorný programátor“: rieši celú úlohu s čo najmenej novým kódom a krátkou odpoveďou. Autor uvádza úsporu okolo 45 % tokenov a viac testov pri rizikovej logike – **neoverené, sú to jeho čísla**; kancelária si to zmeria sama (porovnať `runs` pred/po).

## Kedy
- Linky **tvorba (Appka), produkty, hry** – pri každej úlohe s kódom predvolene úroveň **full**.
- Pri nejasnom alebo veľkom zadaní úroveň **ultra** (najprv spochybní, čo nie je potrebné).
- Nie pre texty, výskum ani video scenáre.

## Ako
1. Prečítaj `ponytail/SKILL.md` a postupuj podľa neho (6 krokov „najmenšia úplná zmena“).
2. Kontrola pred zlúčením: `ponytail-review/SKILL.md`; raz za čas na celé repo `ponytail-audit/SKILL.md` a `ponytail-debt/SKILL.md` (dlh po skratkách).
3. Na konci behu do `runs.summary` jedna veta: čo sa vynechalo a aké je riziko.

## Hranice
- Nikdy neškrtať: kontrolu vstupov, ochranu dát, bezpečnosť, prístupnosť, nič, čo Vedúci chcel.
- Pravidlá centrály (Playwright snímky + Impeccable pred main, zámok behu) platia ďalej – Ponytail ich neskracuje.
- Hooky, statusline a inštalátor z pôvodného repozitára sa **nekopírovali** (len skilly).

Zdroj a commit: `ZDROJ.txt`. Licencia MIT.
