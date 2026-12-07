---
name: remotion
description: Použi vo Videoštúdiu na výrobu videí kódom (React → skutočné MP4) – epizódy detského YouTube kanála, animované náučné videá, intrá, titulky, upútavky na hry.
---

# Remotion – návrh → skutočné MP4

Zapojené do kancelárie 26. 11. 2026 (Vedúci). Užitočnosť pre kanceláriu: 95 %. Hlavný nástroj Videoštúdia.
Pôvod: https://www.remotion.dev, oficiálne skilly https://github.com/remotion-dev/skills, zafixovaný commit `a3f4098a2afd0e13f6a6f8c8760e275f75457ea9`.

## Ako ho použiť
1. Oficiálne skilly stiahni do samostatného priečinka:
   ```bash
   mkdir -p /tmp/ext && git clone -q https://github.com/remotion-dev/skills /tmp/ext/remotion-skills \
     && git -C /tmp/ext/remotion-skills checkout -q a3f4098a2afd0e13f6a6f8c8760e275f75457ea9
   ```
2. Nový projekt: prečítaj `skills/remotion-create/SKILL.md` (založenie: `npx create-video@latest --yes --blank --no-tailwind <nazov>`).
   Ďalšia práca: `skills/remotion-best-practices/SKILL.md`. Render do MP4: `skills/remotion-render/SKILL.md`. Titulky: `skills/remotion-captions/`.
3. Projekt videa nikdy nezakladaj v repozitári appky kancelaria-app. Patrí do vlastného priečinka alebo repozitára Videoštúdia.

## Licencia (dôležité)
Remotion je zadarmo pre jednotlivcov a malé firmy. Väčšie firmy potrebujú platenú licenciu. Pri každej zmene (firma, živnosť, rast tímu) over aktuálne podmienky na https://www.remotion.dev/docs/license a ak by hrozila platba, daj to Vedúcemu do „Čaká na teba“. Kancelária používa len bezplatné nástroje.

## Pravidlá Videoštúdia
- Pilotná epizóda v angličtine aj slovenčine; obsah zameraný na podporu vývinu dieťaťa.
- Zverejnenie na YouTube robí výhradne Vedúci – výrazne zvýraznená žiadosť v „Čaká na teba“.
- Hotové video skontroluj (obraz, zvuk, dĺžka, titulky) pred odovzdaním.
- Pre animované prvky vo videu môžeš použiť komponenty z `ui-kniznice` (shadcn/ui, Magic UI, Lucide), lebo Remotion je React.
