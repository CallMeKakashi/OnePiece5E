---
type: actor
faction: "[[World/Factions/World Government/Marines/index|Marines]]"
status: draft
publish: true
sources:
  - "[[Episode 25 - Fire Storm]]"
  - "[[Episode 23 - Choice for life]]"
foundry_template_json: "Foundry/actors-json/leon.json"
foundry_actor_id: "CRzQHL4mLXxZFybo"
foundry_live_slug: "commander-leon"
---

## Visuals

![[Attachments/leon-portrait.png|Portrait]]


## Description

Marine **G-9** commander with burn-scar rapier. **Flame Logia** awakening mid-fight.

## Role

Commander in the [[World/Factions/World Government/Marines/index|Marines]] (G-9). Escort fleet duelist. [[🗡️ Goru Yamashita (formerly Goru Valencruz)|Goru]] asked party to spare him when possible.

Devil Fruit: [[Mera Mera no Mi]].

## Personal Quests

Nothing established in play.

## Backstory

Named on [[Calder Voss]]'s routing papers (G-9 assignment).

## Episode 22

- Named on Voss's routing paper as Commander of G-9, one of two captains escorting Droven to Noosehold ([[Session 022 — The Missing Piece|Episode 22]]).

## Episode 23

- Mentioned on Vorro's documents (G-9).

## Episode 25

- Stands on the mast and offers the crew a peaceful retreat in G-9's name, then fights with air-slash Tempest Kicks and Haki. Ignites as a Flame Logia (burn scars and right eye aflame, rain stops) and kills the saber-tooth. Falls to Alice's Conqueror's Haki, and Marines carry him away alive ([[Session 025 — Fire Storm|Episode 25]]).
- Vows to an unnamed captain: "I promise, Captain, I will not use this until I'm ready." ([[Session 025 — Fire Storm|Episode 25]]).
- Takes a bullet in the leg from [[Matthew -The Jack- Burgess|Jack]]'s critical ([[Session 025 — Fire Storm|Episode 25]]).

## Related

- [[Calder Voss]]
- [[1478-16sun [Newspaper] Grand Line Tribune — Evening]] (Lunarfold / prisoner transports)

## Build template (Foundry)

> **Build template only** — not the live Foundry sheet. Running stats live in the Pi world `blood-and-brine` → `data/actors/`.

Workshop JSON (import/build): `[[Foundry/actors-json/leon.json]]`.

## Live sheet (Foundry)

*Last synced: 2026-05-31 05:10 UTC*

```statblock
name: Commander Leon
size: medium
type: humanoid
alignment: lawful neutral
ac: 18
hp: 210
speed: walk 40 ft.
stats: [16, 20, 18, 12, 16, 14]
cr: 11
damage_immunities: fire
damage_resistances: bludgeoning, piercing, slashing
skills:
- Acrobatics: +7
- Athletics: +7
- Intimidation: +6
- Nature: +3
- Perception: +7
- Survival: +5
traits:
- name: Magnolia (Skillful Grade Rapier)
  desc: (See Foundry for activity details.)
- name: Multiattack
  desc: Leon makes three attacks with Magnolia or two attacks and one Rokushiki ability.
- name: Shigan (Finger Pistol)
  desc: A precise piercing strike that ignores resistance to non-magical attacks.
- name: Rankyaku (Tempest Kick)
  desc: Sends a flying blade of air. On fail, target takes full damage, half on success.
- name: Soru (Flash Step)
  desc: Leon can teleport up to 30 ft as a bonus action without provoking opportunity attacks.
- name: Kenbunshoku Haki (Observation)
  desc: Leon has advantage on Dexterity saving throws and cannot be surprised.
- name: Busoshoku Haki (Armament)
  desc: "Leon's weapon attacks are magical and deal an extra 1d6 force damage."
- name: Flame Awakening (Phase 2)
  desc: At 100 HP, Leon transforms into a flame logia. Gains fire resistance, immunity to non-magical attacks without Haki, and deals +1d8 fire damage on attacks.
- name: Flame Slash
  desc: (See Foundry for activity details.)
- name: Fire Burst
  desc: Creatures in 20 ft radius take fire damage, half on success.
```

## Foundry build

Rebuilt 2026-10-10 in `bb-rehearsal` (`OP5E/Marines`): Human Fighter 6 (Samurai) / Brawler 6 (Six Powers Master), CR 10, AC 18, HP 210. Rapier duelist with all six Rokushiki techniques, Armament and Observation Haki, and the Mera Mera no Mi as a Logia with six Devil Fruit Uses. Flame body, slash, burst and command are reflavoured compendium creations. See `op5e/docs/NPC-BUILDS.md`.