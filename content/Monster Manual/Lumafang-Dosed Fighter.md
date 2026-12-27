---
type: monster
status: draft
publish: true
---
# Lumafang-Dosed Fighter

## Visuals

![[Attachments/monsters/berserker.webp|registry-image]]

**Look:** A ring bruiser with **glowing veins** and twitchy movements — fighting on borrowed time from a volatile injection.

## Role

Ring test subject pumped full of serum; burns out fast and explodes on death.

## Appearances

- Not used in a session yet.

## Related

- [[LunaFang Serum]]
- [[Monster Manual/index|Monster Manual]]

## Stat block

```statblock
name: Lumafang-Dosed Fighter
size: Medium
type: humanoid
alignment: Chaotic Evil
ac: 15
hp: 60
hit_dice: 8d8+24
speed: 40 ft.
stats: [18, 14, 16, 8, 10, 8]
saves:
  - strength: 6
  - constitution: 5
skillsaves:
  - athletics: 6
damage_resistances: fire, psychic (for 1 minute after dose)
cr: 3
traits:
  - name: Unstable Serum
    desc: At end of each turn, take 5 (1d10) damage; on death, explode 10 ft., DC 13 Dex save or 7 (2d6) fire.
actions:
  - name: Multiattack
    desc: 2 Feral Punches.
  - name: Feral Punch
    desc: "+6 to hit, 5 ft., 9 (1d10 + 4) bludgeoning + 1d6 fire."
```