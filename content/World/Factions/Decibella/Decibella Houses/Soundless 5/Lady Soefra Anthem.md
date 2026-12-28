---
type: actor
faction: "[[World/Factions/Decibella/Decibella Houses/Soundless 5/index|Soundless 5]]"
status: draft
publish: true
foundry_template_json: "Foundry/actors-json/treble-anthem.json"
foundry_actor_id: "OzxOu0Sg39T5aVuF"
foundry_live_slug: "lady-seofra-anthem"
---

## Description

Tall, slender woman wearing a dress made of stained glass and carrying a baton. Loud, opera sounding voice.

## Role

**Alive and at large**; probably has some Anthem troops with her.

One of the [[World/Factions/Decibella/Decibella Houses/Soundless 5/index|Soundless 5]], the enforcers of silence in [[World/World Map/Grand Line/Decibella Kingdom/index|Decibella Kingdom]].

## Personal Quests

Nothing established in play.

## Backstory

Twin sister of [[Sephra Anthem]]. Was jealous of [[Cadence]]'s childhood singing talent and had her masked earlier than other Decibellans.

## Episode 14

- Tortures [[Cadence]] in the Royal Opera House; her sonic notes (shatter, vertigo, a 15-thunder shockwave) and charm hurt the crew, injuring Malphas's ear (temporary) dropping Roma to 2 HP, and a final blast drops [[Malphas]], [[B.O.B]] and Tigor to 0 HP. Charms Baptiste; the crew downs her and her twin, and neither was killed ([[Session 014 — The Decibel Decree|Episode 14]]).

## Episode 16

- Heals the whole crew with a high note when [[Riff Sin]] holds a shotgun to her head, then escapes with the guards. Her mute twin [[Sephra Anthem]] is killed by [[Roma]] ([[Session 016 — Broken Promises|Episode 16]]).

## Build template (Foundry)

> **Build template only** — not the live Foundry sheet. Running stats live in the Pi world `blood-and-brine` → `data/actors/`.

Workshop JSON (import/build): `[[Foundry/actors-json/treble-anthem.json]]`.

## Live sheet (Foundry)

*Last synced: 2026-05-31 05:10 UTC*

```statblock
name: Lady Seofra Anthem
size: medium
type: humanoid
alignment: 
ac: 12
hp: 71 (53)
speed: walk 30 ft.
stats: [11, 14, 12, 10, 13, 14]
cr: 2
skills:
- Acrobatics: +4
- History: +2
- Perception: +5
- Performance: +6
- Sleight of Hand: +4
traits:
- name: Thunderwave
  desc: "A wave of thunderous force sweeps out from you. Each creature in a 15-foot cube originating from you must make a Constitution saving throw. On a failed save, a creature takes 2d8 thunder damage and is pushed 10 feet away from you. On a successful save, the creature takes half as much damage and isn't pushed.In addition, unsecured objects that are completely within the area of effect are automatically pushed 10 feet away from you by the spell's effect, and the spell emits a..."
- name: Charm Person
  desc: You attempt to charm a humanoid you can see within range. It must make a Wisdom saving throw, and does so with advantage if you or your companions are fighting it. If it fails the saving throw, it is by you until the spell ends or until you or your companions do anything harmful to it. The charmed creature regards you as a friendly acquaintance. When the spell ends, the creature knows it was charmed by you.At Higher Levels. When you cast this spell using a spell slot of 2n...
- name: Healing Word
  desc: A creature of your choice that you can see within range regains hit points equal to 1d4 + your spellcasting ability modifier. This spell has no effect on undead or constructs.At Higher Levels. When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d4 for each slot level above 1st.
- name: Shatter
  desc: "A sudden loud ringing noise, painfully intense, erupts from a point of your choice within range. Each creature in a 10-foot-radius sphere centered on that point must make a Constitution saving throw. A creature takes 3d8 thunder damage on a failed save, or half as much damage on a successful one. A creature made of inorganic material such as stone, crystal, or metal has disadvantage on this saving throw.A nonmagical object that isn't being worn or carried also takes the da..."
- name: Silence
  desc: For the Duration, no sound can be created within or pass through a 20-foot-radius sphere centered on a point you choose within range. Any creature or object entirely inside the sphere is immune to thunder damage, and creatures are Deafened while entirely inside it. Casting a Spell that includes a verbal component is impossible there.
- name: "Conductor's Baton"
  desc: A medium sized blade with a firm crossguard and a leather-wrapped handle. A versatile weapon which makes up in versatility what it lacks in reach.
- name: Taunt
  desc: "Creatures within 30 feet who can hear her must make a DC 12 Charisma save or have disadvantage on ability checks, attack rolls, and saving throws until the start of the bard's next turn."
- name: The High Note
  desc: (See Foundry for activity details.)
- name: Mantle of Inspiration
  desc: You can weave fey magic into a song or dance to fill others with vigor. As a Bonus Action, you can expend a use of Bardic Inspiration, rolling a Bardic Inspiration die. When you do so, choose a number of other creatures within 60 feet of yourself, up to a number equal to your Charisma modifier (minimum of one creature). Each of those creatures gains a number of Temporary Hit Points equal to two times the number rolled on the Bardic Inspiration die, and then each can use it...
```

## Foundry build (bb-rehearsal, 2026-10-10)

- **Human Bard 11 (Bewitchment)**, Entertainer, Musician, **CR 9**. Str 8, Dex 15, Con 15, Int 10, Wis 13, Cha 20. HP 198 (CR band override), gown AC base 14, DC 17.
- Heart Strings (no Devil Fruit), Bard creations, Potent Creativity (+5 trick damage), Soundless Crescendo (6d8 thunder, DC 17).
- Live folder: OP5E/Soundless 5.
- Art status: placeholder portrait and token, does not match her description. Credit details in `docs/art-credits.md`. Rebuild steps: `op5e/docs/NPC-BUILDS.md`.