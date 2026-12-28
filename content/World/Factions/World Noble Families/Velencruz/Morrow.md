---
foundry_actor_id_alt: "XuWCaHUPRKsodXop"
type: actor
faction: "[[World/Factions/World Noble Families/Velencruz/index|Velencruz]]"
status: draft
publish: true
foundry_actor_id: "2c7ddf7f0cf7ced4"
foundry_live_slug: "mikey"
---

# Morrow

## Visuals

![[Attachments/morrow-portrait.jpg|Portrait]]

## Description

Velencruz operative. Uses the **DevilMask** disguise (see [[🗡️ Goru Yamashita (formerly Goru Valencruz)]]).

## Role

House Velencruz agent.

## Personal Quests

Nothing established in play.

## Backstory

Nothing established in play.

## Related

- [[World/Factions/World Noble Families/Velencruz/index|Velencruz]]
- [[🗡️ Goru Yamashita (formerly Goru Valencruz)]]

### Mikey (untransformed)

> **Live Foundry sheet** — synced from world DB `blood-and-brine`. Not the workshop build template. Re-sync: `python scripts/sync_foundry_live_markdown.py`.

Actor id: `XuWCaHUPRKsodXop` · synced 2026-05-31 03:45 UTC

```statblock
name: Mikey
size: large
type: beast
alignment: unaligned
ac: 13
hp: 32
speed: walk 40 ft.
stats: [14, 16, 14, 6, 12, 10]
cr: 1
senses: darkvision 60 ft.
traits:
- name: Keen Hearing and Smell
  desc: Mikey has advantage on Wisdom (Perception) checks that rely on hearing or smell.
- name: Loyal Companion
  desc: Mikey gains advantage on saving throws while within 30 ft of a bonded ally.
- name: Bite
  desc: See Foundry.
- name: ⚠ Transformation: Morrow
  desc: Mikey transforms into Morrow for 1 minute.
- name: Morrow Claw
  desc: See Foundry.
- name: Morrow Bite
  desc: See Foundry.
- name: Rend (Morrow Only)
  desc: If both claw attacks hit the same target, deal an additional 2d6 slashing damage.
- name: Feral Frenzy
  desc: Morrow makes two claw attacks and one bite attack each turn.
- name: Spiked Hide
  desc: Creatures that hit Morrow with melee attacks take 1d4 piercing damage.
```

## Live sheet (Foundry)

*Last synced: 2026-05-31 05:10 UTC*

```statblock
name: Mikey
size: large
type: beast
alignment: unaligned
ac: 13
hp: 32
speed: walk 40 ft.
stats: [14, 16, 14, 6, 12, 10]
cr: 1
senses: darkvision 60 ft.
traits:
- name: Keen Hearing and Smell
  desc: Mikey has advantage on Wisdom (Perception) checks that rely on hearing or smell.
- name: Loyal Companion
  desc: Mikey gains advantage on saving throws while within 30 ft of a bonded ally.
- name: Bite
  desc: (See Foundry for activity details.)
- name: "⚠ Transformation: Morrow"
  desc: Mikey transforms into Morrow for 1 minute.
- name: Morrow Claw
  desc: (See Foundry for activity details.)
- name: Morrow Bite
  desc: (See Foundry for activity details.)
- name: Rend (Morrow Only)
  desc: If both claw attacks hit the same target, deal an additional 2d6 slashing damage.
- name: Feral Frenzy
  desc: Morrow makes two claw attacks and one bite attack each turn.
- name: Spiked Hide
  desc: Creatures that hit Morrow with melee attacks take 1d4 piercing damage.
```

## Foundry build

Two actors in `OP5E/Driftroot` of `bb-rehearsal`: **Mikey** (Medium CR 1 beast, AC 13, HP 32) and **Morrow (Mikey transformed)** (Large CR 3, AC 14, HP 60, Feral Frenzy, Rend, Spiked Hide). Mikey's Transformation: Morrow (bonus action, 1 minute) swaps sheet and token. Build notes in `op5e/docs/NPC-BUILDS.md`.