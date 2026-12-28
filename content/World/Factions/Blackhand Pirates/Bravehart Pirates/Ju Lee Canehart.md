---
type: actor
faction: "[[World/Factions/Blackhand Pirates/Bravehart Pirates/index|Bravehart Pirates]]"
status: draft
publish: true
sources:
aliases:
  - Julie
  - JuLee
foundry_template_json: "Foundry/actors-json/julee.json"
foundry_actor_id: "goSlhSCMTFmdv4ZV"
foundry_live_slug: "ju-lee"
---

## Visuals

![[Attachments/ju_lee_canehart-portrait.png|Portrait]]

## Description

A girl about 4'3" who calls herself the mascot of the [[World/Factions/Blackhand Pirates/Bravehart Pirates/index|Bravehart Pirates]] (called "Julie" in earlier session notes). Rides and commands [[Crunch]], the armadillo-porcupine sea beast.

## Role

Mascot. Devil Fruit: [[Peto Peto no Mi]].

Treats everyone as a pet. A pat on the head forces a Wisdom save and compels obedience; she does it to animals and tried it on [[Roma]], who failed. She kicks [[Tray]] across a room for pulling her hand away. [[Thompson Canehart]] warns newcomers to be careful of her. The source of the power is not known.

## Personal Quests

Nothing established in play.

## Backstory

Saved as a baby from a raid by Shu ([[Thompson Canehart]]), who named her after his mother; freed with Shu and [[Tray]] by [[Mira the Unbreakable|Mira]], who took them home to Blackwater — see [[[Backstory] Mira — Journey Part 2]].

## Episode 26

- Jumps out of Crunch's tongue in the waterfall cave and asks [[Baptiste]] for a present, then food for Crunch. Gives Roma a toy kaiju after patting his head. Stays behind with Thompson when the crew goes to train ([[Session 026 — Daliance of Hearts|Episode 26]]).

## Episode 31

- Lands on the crew's ship on [[Mira the Unbreakable|Mira]]'s shoulders, is given the [[Turtle Egg|turtle egg]], and is taken back to Mira's ship from the training grounds ([[Session 031 — A walk through the town|Episode 31]]).

## Episode 34

- Is assigned to [[Thompson Canehart|Thompson]]'s team for [[Brooktown]], riding [[Crunch]], over [[Baptiste]]'s objection ([[Session 034 — Linus' Hunch|Episode 34]]).

## Episode 37

- Arrives with [[Tray]] from the other side to meet [[Mira the Unbreakable|Mira]] and the crew at West Town at sunrise ([[Session 036 — Lost in the Mist|Episode 37]]).

## Episode 39

- Seen on a projection in West Town, pushing through an army of mafia men with [[Crunch]] towards a house with two men on its roof ([[Session 038 — Ganymede Trials|Episode 39]]).

## Episode 40

- Is hidden in [[Crunch]]'s shell in the [[West Town]] bar. Crunch carries her off underground, wrapped in a cloth ([[Session 039 — Paint it Black|Episode 40]]).

## Episode 42

- Screams for [[Mira the Unbreakable|Mira]], [[Tray]] and Thompson from [[Crunch]]'s head at a farm in [[West Town]]. Her fruit's power takes hold of [[Roma]] from a distance. [[Baptiste]] calms her down and catches a dart aimed at her ([[Session 041 — Impossible Odds|Episode 42]]).
- Comes back when Baptiste calls, lays her head on the unconscious [[Goro]] and says he is hurt, scared and looking for his friends. Takes him underground with Crunch, against the crew's doubts ([[Session 041 — Impossible Odds|Episode 42]]).

## Episode 43

- Comes aboard the crew's ship with [[Crunch]] and [[Goro]]. Has a rough time, and [[Linus Marrow|Linus]] puts her to sleep ([[Session 042 — A Somber Retreat|Episode 43]]).

## Episode 44

- Is carried away asleep by [[Baptiste]], so that she does not see [[Mira the Unbreakable|Mira]] without breath. Later tells him about her training with [[Luu|Lou]] ([[Session 043 — Dinner with the Families|Episode 44]]).

## Episode 45

- Plays the noble lady whose guards the crew pretend to be, and gets them past the guards of [[World/World Map/South Blue/Meridian Island/index|Meridian Island]] ([[Session 044 — Odds on Roma|Episode 45]]).

## Episode 46

- Is poisoned with Sea King venom at the dojo on [[World/World Map/South Blue/Meridian Island/index|Meridian Island]] and held with a blade at her neck by [[Jay and May|May]]. [[Luna]] heals her. Remembers only that [[Thompson Canehart|Thompson]] was arguing with somebody. Stays on the ship and plays with Luna ([[Session 045 — Shatter the Dome|Episode 46]]).

## Episode 49

- Makes [[Cade Tigor Cooper|Cade]] a necklace of shells for his birthday ([[Session 049 — Beware the Cross|Episode 49]]).

## Build template (Foundry)

> **Build template only** — not the live Foundry sheet. Running stats live in the Pi world `blood-and-brine` → `data/actors/`.

Workshop JSON (import/build): `[[Foundry/actors-json/julee.json]]`.

### Crunch (sea beast pet)

> **Live Foundry sheet** — synced from world DB `blood-and-brine`. Not the workshop build template. Re-sync: `python scripts/sync_foundry_live_markdown.py`.

Actor id: `cvKipsTFuy0OeDYf` · synced 2026-05-31 03:45 UTC

```statblock
name: Crunch
size: huge
type: monstrosity
alignment: unaligned
ac: 19
hp: 285
speed: walk 20 ft., burrow 30 ft., swim 60 ft.
stats: [26, 12, 24, 5, 14, 10]
cr: 16
senses: darkvision 120 ft.
damage_immunities: poison
damage_resistances: bludgeoning, piercing, slashing
condition_immunities: frightened
skills:
- Acrobatics: +5
- Athletics: +12
- Intimidation: +4
- Perception: +6
traits:
- name: Multiattack
  desc: The Leviathan makes three attacks: one Bite and two Claw attacks.
- name: Bite
  desc: A crushing bite. If the target is Large or smaller, it must succeed on a DC 18 Strength save or be grappled.
- name: Claw
  desc: Massive digging claws tear into enemies.
- name: Rolling Rampage (Recharge 5-6)
  desc: The Leviathan curls into a ball and rolls in a 60 ft line. Creatures in the path must make a DC 19 Dex save, taking 10d10 bludgeoning damage on failure, half on success. On failure, creatures are also knocked prone.
- name: Tidal Slam
  desc: The Leviathan slams its body into water or ground, creating a shockwave. All creatures within 20 ft must succeed on a DC 19 Strength save or take 6d10 bludgeoning damage and be pushed 20 ft.
- name: Burrow Ambush
  desc: If the Leviathan emerges from burrow beneath a creature, that creature must make a DC 19 Dex save or take 8d10 damage and be knocked prone.
- name: Armored Shell
  desc: The Leviathan has resistance to all non-magical damage. Additionally, as a reaction, it can curl up, gaining +4 AC until the start of its next turn but reducing its speed to 0.
- name: Sea King Presence
  desc: Creatures of CR 3 or lower within 60 ft must succeed on a DC 16 Wisdom save or become frightened for 1 minute.
```

## Live sheet (Foundry)

*Last synced: 2026-05-31 05:10 UTC*

```statblock
name: Ju Lee
size: small
type: humanoid
alignment: chaotic good
ac: 16
hp: 121 (110)
speed: walk 40 ft., climb 30 ft.
stats: [8, 20, 12, 11, 16, 18]
cr: 7
condition_immunities: frightened
skills:
- Acrobatics: +9
- Animal Handling: +9
- Athletics: +7
- Insight: +7
- Intimidation: +7
- Perception: +7
- Persuasion: +9
- Stealth: +9
- Survival: +7
traits:
- name: "Pet-Pet Fruit: Tame"
  desc: If Ju Lee pets a Beast (melee range), it must succeed on a DC 16 Wisdom save or be charmed indefinitely. Hostile creatures have advantage unless restrained or subdued.
- name: Dagger (Gifted Treasure)
  desc: (See Foundry for activity details.)
- name: Call My Friends (1/Day)
  desc: Summons 1d4 friendly beasts within 300 ft.
- name: Nimble Escape
  desc: "the [[lookup @name lowercase]] can take the Disengage or Hide action as a bonus action on each of its turns."
- name: Animal Affinity
  desc: Advantage on Animal Handling checks. Non-hostile beasts do not attack her.
- name: Quick Step
  desc: "Can move through larger creatures and avoids opportunity attacks if she hasn't attacked."
- name: Brawler
  desc: The BrawlerLevelProficiency BonusBrawlingSpirit PointsUnarmored MovementFeatures1st+21d6--Brawling, Unarmored Defense2nd+21d62+10 ft.Spirit, Unarmored Movement3rd+21d63+10 ft.Brawling Style, Deflect Missiles4th+21d64+10 ft.Ability Score Improvement, Brace for Impact5th+31d65+10 ft.Extra Attack, Stunning Strike6th+31d86+15 ft.Style Feature7th+31d87+15 ft.Evasion, Shake it Off8th+31d88+15 ft.Ability Score Improvement9th+41d89+15 ft.Unarmored Movement Improvement10th+41d810+2...
- name: Unarmored Defense
  desc: Beginning at 1st level, while you are wearing no armor and not wielding a shield, your AC equals 10 + your Dexterity modifier + your Wisdom modifier.
- name: Brawling
  desc: "At 1st Level, your experience in street fighting gives you mastery of combat styles that use unarmed strikes and brawler weapons, which are improvised weapons and any simple melee weapons⁠ that lacks the two-handed or heavy property.You gain the following benefits while you are unarmed or wielding only brawler weapons and you aren't wearing armor or wielding a shield:You can use Dexterity instead of Strength for the attack and damage rolls of your unarmed strikes and brawl..."
- name: Unarmed Strike
  desc: Instead of using a weapon to make a melee attack, you can use a punch, kick, head-butt, or similar forceful blow. In game terms, this is an Unarmed Strike-a melee attack that involves you using your body to damage, grapple, or shove a target within 5 feet of you.Whenever you use your Unarmed Strike, choose one of the following options for its effect.Damage. You make an attack roll against the target. Your bonus to the roll equals your Strength modifier plus your Proficienc...
```