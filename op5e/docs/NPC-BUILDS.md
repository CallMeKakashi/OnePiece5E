# NPC builds (Meridian Island arc)

How the arc's NPCs were built, so any of them can be rebuilt or changed. Everything is standalone JSON (no `Compendium.op5e` references, no DAE flags) written to `Foundry/actors-json/` (gitignored, regenerable). All of them live in the world folder **Meridian Island**.

**Method.** Every class-based NPC uses the real pipeline (`npm run actor:build -- --spec @<spec> --out <file>`), so classes, subclasses, features, kit and Haki are real compendium data. A second spec builds the second class of a multiclass and the custom script merges it. The custom script then adds the homebrew, the Chapter 7 additional power, spells, and a CR balance pass. `refresh-from-packs.ts` copies the automation (activities, effects, uses) from the built packs onto the embedded features, because the pipeline embeds raw class data that has none; `standaloneSummons()` exports a summon actor and rewrites the profile to a world id.

Rules used for every build: every creation choice comes from the user (or an approved default list for the guards); non-fruit characters get one Chapter 7 additional power; the CR balance pass is automatic (a straight class build lands well under its CR, so HP is overridden to the DMG band and a labelled bespoke feature adds damage).

| NPC | Build | CR | Script | Specs |
|---|---|---|---|---|
| Kyle Sollen | Human Bard 11 (Lore) / Rogue 4 (Inquisitive), Sphinx-Sphinx Fruit (mythical zoan) | 13 | `build-kyle-sollen-custom.ts`, `build-kyle-sollen-sphinx.ts` | `kyle-sollen-spec.json`, `kyle-sollen-rogue-spec.json` |
| Sphinx (Full Beast / Hybrid) | Transform targets for Kyle (fixed ids, Kyle's profiles point at them) | n/a | `build-kyle-sollen-sphinx.ts` | n/a |
| Tyrell | Moose Mink Barbarian 8 (Pugilist) / Brawler 7 (Sumo Wrestler), Armorless Guardian | 12 | `build-tyrell-custom.ts` | `tyrell-spec.json`, `tyrell-brawler-spec.json` |
| The Gallows (ally) | Human Fighter 7 (Blitzkrieg) / Rogue 3 (Bruiser), Multiple Weapon Style | 8 | `build-gallows-custom.ts ally` | `gallows-spec.json`, `gallows-rogue-spec.json` |
| The Gallows (Boss) | Fighter 10 / Rogue 5, legendary actions + lair | 12 | `build-gallows-custom.ts boss` | `gallows-boss-spec.json`, `gallows-boss-rogue-spec.json` |
| Coast Guard, Pirate Guard, Judith, May, Jay, Shin | Guards of the island (see `prep-guards.mjs` for every pick) | 1/2, 3, 5, 6, 6, 8 | `prep-guards.mjs` then `build-guards-custom.ts` | written by `prep-guards.mjs` |
| Kanto (Fenrir) | Monster-style young multichromatic dragon, possessed oni | 14 | `build-kanto.ts` | none |

**Rebuild one NPC** (from `op5e/`): `npm run actor:build -- --spec @dev/generate-foundry-actor/specs/<slug>-spec.json --out ../Foundry/actors-json/<slug>-chassis.json` (and the rogue/brawler half the same way, `-rogue-part.json`), then `node node_modules/tsx/dist/cli.mjs dev/generate-foundry-actor/build-<slug>-custom.ts`. The guards: `node dev/generate-foundry-actor/prep-guards.mjs` then `build-guards-custom.ts [slug]`.

**Tools.** `dev/harness/import-npc.mjs <json> [--folder name] [--keep-id]` imports a new actor and prints the numbers Foundry computes; `dev/harness/sync-npc.mjs <json>` re-applies a rebuilt JSON onto the existing actor in place and keeps the portrait, token and folder; `dev/harness/fight-sim.mjs` is a rough Monte Carlo of Kyle + Tyrell against a party (not a real combat).

**Balance overrides (all labelled on the sheets).** Kyle: HP 255, vest base AC 13, Khopesh 4d8 + Sunbrand Verdict 4d6, bespoke Multiattack, Riddle 12d8, Sandstorm 10d8. Tyrell: HP 240, Bodyguard's Build +2d8. Gallows: HP 182 / 240, batons 2d6 / 3d6. Guards: HP at the low end of their CR band plus Veteran's Edge (+1d8 to +3d8 weapon damage). Kanto: HP 273, AC 18, DC 18.

**Known gaps.** The Machiavellian Misfit power (Shin) asks for 10 Rogue levels and he has 4 (the user's choice). Armor Class of Judith and the Coast Guard (17) is above their CR band. Pirate Guard HP (105) is heavy for a mook. Rough Monte Carlo only: none of the new NPCs has been played in a real fight. Placeholder art on Kanto; the Afterimage summon uses a stock icon.

**Moving them to another world.** `Foundry/actors-json/meridian-island-bundle.json` plus `meridian-island-import-macro.js` recreate the folder and all 14 actors with ids kept (the transforms and the Afterimage summon point at actors by id). The bundle is exported from the rehearsal world, so it carries the portraits and tokens set there.

## Validation and world cleanup (2026-10-08)
- `dev/harness/npc-validate.mjs` checks every Meridian Island NPC (and `--world` the whole world, read-only): HP and AC against the DMG band for the CR (HP bands: CR 1/2 36-49, 3 101-115, 5 131-145, 6 146-160, 8 176-190, 12 236-250, 13 251-265, 14 266-280), every damage formula and uses value, effects that really apply (Veteran's Edge, Bodyguard's Build), spells and slots, boss resources, transform and summon targets, one body armour equipped, and every image. All 14 pass.
- Fixes from it: HP of Kyle (255), Tyrell (240), the boss Gallows (240) and the Pirate Guard (105) moved to their real band; Coast Guard, Judith and Jay have the uniform armour (white coats, floral coats) and AC in band; the stale encumbered effect is gone and the encumbrance rule is off in the rehearsal world.
- `dev/harness/fix-images.mjs` repaired 954 broken or default image references in the rehearsal world (old Windows-sync and one-piece-5e paths matched to files that exist, the D&D Beyond importer icons replaced by the system's school icons and stock icons, stock creature icons for monsters whose art is gone, stock icons for items on the grey default). Every change is listed in `reports/image-fixes.json`.
- A harness bug deleted the real Baptiste from the rehearsal copy on Oct 7 (a name-based cleanup in `shop-approval.mjs`). He was restored from the blood-and-brine database files (copied first, not opened in place). The cleanups now delete only their own `[SA]`/`[DEMO]` scratch actors, and `import-npc.mjs` never deletes without `--replace`.
- Emulated fight: `dev/harness/fight-players.mjs` (one headless browser per player user, through the public site) plus the GM session in the Browser pane.

## Decibella and Braveheart NPCs (2026-10-10)

Cadence and Facade were rebuilt from scratch (every choice asked, none carried from the retired Oct 10 Codex builds) and live in the rehearsal world folders `OP5E/Silenced` and `OP5E/Blackhand`. Same method as above: `npm run actor:build -- --spec @dev/generate-foundry-actor/specs/<slug>-spec.json --out ../Foundry/actors-json/<slug>-chassis.json`, then `node node_modules/tsx/dist/cli.mjs dev/generate-foundry-actor/build-<slug>-custom.ts`, then `dev/harness/import-npc.mjs ../Foundry/actors-json/<slug>.json --replace` and `ensure-<slug>-folder.mjs`.

| NPC | Build | CR | Script | Specs |
|---|---|---|---|---|
| Cadence | Human Savant 12 (Thundering Resolve), Revolutionary, Captain, Shire Shire no Mi | 10 | `build-cadence-custom.ts` | `cadence-spec.json` |
| Facade | Artificial Human (Augmented) Gadgeteer 10 (Artillerist), Smuggler, Scholar, Ricochet Rounds | 8 | `build-facade-custom.ts` | `facade-spec.json` |

- **Cadence:** the four fruit powers come from `Devil Fruits/Shire Shire no Mi.md` (Fiat bonus action 3/long rest; Absolute Imperative action, DC 17 Wisdom, 3d8 psychic and frightened, 3/long rest; Crushing Mandate and Lingering Order passive). Feats Inspiring Leader, Tough, Unarmed Master, Iron-Willed (War Caster and Resilient do not exist in this sourcebook). HP 210, AC 18, DC 17. Balance feature Voice of the Silenced (+2d8 thunder on melee). Conqueror's Haki is present but uncontrolled (flavour).
- **Facade:** mods Extended Barrel, Heavy Artillery, Enhanced Defenses (applied by its Apply activity to a targeted token: AC 16, or 18 once applied). HP 183, DC 17. Balance features: Reinforced Cyborg Shell (light armour, base AC 14) and OHM Targeting Suite (+2d6 ranged). The Mechanical Cannon summon is exported as `facade-summon-mechanical-cannon.json` and must be imported first with `--keep-id`. No homunculus: the Gadgeteer has none (it was a D&D artificer infusion).
- **Validation (live, bb-rehearsal):** folders nested, images load, no duplicate role or Haki, Haki tiers present (Cadence Observation, Armament, Conqueror's Novice; Facade Armament Novice and Apprentice), class and fruit activities present. Passive class features and Ricochet Rounds are text-only, per `automation-status.md`.
- **Not played in a real fight.** Art credit status is in `docs/art-credits.md`.

## Sand Rats, Sharkfin Pirates and Soundless 5 NPCs (2026-10-10)

Issues 52 and 53. Built with the same method as above (`actor:build` spec, then `build-<slug>-custom.ts`, then `import-npc.mjs --replace`). Ability scores below include the Human +1/+1/+1.

| NPC | Build | CR | Script | Specs |
|---|---|---|---|---|
| Lady Soefra Anthem | Human Bard 11 (Bewitchment), Entertainer, Musician, Heart Strings | 9 | `build-soefra-custom.ts` | `soefra-spec.json` |
| Khael Dhamar | Human Fighter 5 (Champion) / Rogue 3 (Thief), L8 | 5 | `build-khael-custom.ts` | `khael-spec.json`, `khael-rogue-spec.json` |
| Cecilia Moore | Human Marksman 5 (Bounty Hunter) / Rogue 3 (Thief), L8 | 5 | `build-cecilia-custom.ts` | `cecilia-spec.json`, `cecilia-rogue-spec.json` |
| Tariq Solen | Human Marksman 5 (Sniper) | 3 | `build-tariq-custom.ts` | `tariq-spec.json` |
| Irik Fen | Human Rogue 8 (Fencer), Navigator, Dabu Dabu no Mi | 4 | `build-irik-custom.ts` | `irik-spec.json` |
| Saeva Virell | Human Fighter 5 (Champion) / Barbarian 3 (Blade Master), Sailor, Deckhand | 5 | `build-saeva-custom.ts` | `saeva-spec.json`, `saeva-barbarian-spec.json` |
| Vex | 2014 SRD Baboon copy | 0 | none | unchanged |

- **Lady Soefra Anthem:** scores Str 8, Dex 15, Con 15, Int 10, Wis 13, Cha 20 (Con, Dex, Wis +1 being applied). HP 198 (override to the CR 9 band), DC 17, gown base AC 14. Balance features: Potent Creativity (+5 trick damage) and Soundless Crescendo (6d8 thunder, DC 17). Bard saves Dex/Cha. Placeholder art.
- **Khael Dhamar:** Str 15, Dex 17, Con 15, Int 10, Wis 12, Cha 10. HP 138 (`5d10 + 3d8 + 16`). Dual Wielder, Two-Weapon Fighting, Multiple Weapon Style, Additional Strike, Armament Novice. Fighter saves Str/Con. Placeholder art.
- **Cecilia Moore:** Str 8, Dex 19, Con 15, Int 10, Wis 15, Cha 10. HP 135 (balance override over real dice, DMG CR 5 band 131-145), Marksman saves Dex/Wis. Ricochet Rounds, Bounty Hunter creations, pistol, cutlass and dagger. Placeholder art.
- **Tariq Solen:** Str 8, Dex 19, Con 13, Int 10, Wis 15, Cha 10. HP 105 (override, DMG CR 3 band 101-115; skills include Acrobatics), Marksman saves Dex/Wis, Archery style, Sniper creations (Advanced Weapon, Retreat, Grounding, Cloud of Daggers). No new art; default sheet image.
- **Irik Fen:** Str 10, Dex 20, Con 15, Int 14, Wis 13, Cha 8 (corrected 2026-10-11, the earlier line was stale). HP 123 (kept override, CR 4 band 116-130; Leather Armor unequipped because Dueling Defense applies only unarmored; art path SharkFin Pirates). Compendium Dabu Dabu no Mi with the Test Subject Clone summon (his Double), plus Bait and Switch. Mirror Image, Misty Step and Bait and Switch each spend a Devil Fruit Use. Uses = floor((8+1)/2) = 4, Paramecia +1 = 5 max, long rest.
- **Saeva Virell:** male. Str 17, Dex 15, Con 17, Int 8, Wis 12, Cha 10. HP 138 (`5d10 + 3d12 + 32`). Styles Dueling, Versatile Fighting and Defense (Fighting Initiate); Scimitar Master. Rage damage bonus equals proficiency bonus, Strength-only by name (the mwak bonus cannot filter by ability). The Javelin stands in for the harpoon. Deckhand tool: Cook's Utensils.
- **Vex:** 2014 SRD Baboon copy, CR 0, unchanged; placeholder art only.
- **Sourcebook-strict rules used:** proficiency bonus from the table (not a fixed value), Marksman saves Dex/Wis, and the Devil Fruit Uses rule (+1 use every odd level, Paramecia +1). Art status in `docs/art-credits.md`. None played in a real fight.

## Kaen Solaris and Vesper Grimrose (2026-10-10)

Same method (`actor:build` spec, `build-<slug>-custom.ts`, `import-npc.mjs --replace`, `ensure-npc-folder.mjs`). Ability scores include the Human +1/+1/+1.

| NPC | Build | CR | Script | Specs |
|---|---|---|---|---|
| Kaen Solaris | Human Fighter 20 (Samurai), Knight, Master at Arms, Tough Customer. Sourcebook has no Paladin, so no homebrew powers. Relics Icarus, Aegis of Sol, Bulwark of Sol | 20 | `build-kaen-custom.ts` | `kaen-spec.json` |
| Vesper Grimrose | Human Rogue 8 (Assassin), Bounty Hunter, Scholar, Cheater Cheater, no Haki | 5 | `build-vesper-custom.ts` | `vesper-spec.json` |

- **Kaen:** HP 318 (override, real 224), AC 19. Icarus is a +3 longsword (3d8 + 8 slashing + 2d8 radiant, about 126 a round, +15 to hit against a +10 band) with a Shed Light bonus action; Aegis of Sol is chain mail with radiant resistance; Bulwark of Sol is a +2 shield with a Guardian's Interposition reaction (1d10 + proficiency). Conqueror's Haki DC 17 against 19 (not raised). Haki: Conqueror's Novice, Apprentice, Journeyman, Armament Novice, Observation Novice. All seven ASIs were feats.
- **Vesper:** HP 138 (override, real 52), AC 15, rapier bumped to 3d8 + 4. Feats Poisoner (level 4) and Mobile (level 8), Skill Expert from Scholar (+1 Dex, Investigation, Perception expertise). Expertise Stealth, Sleight of Hand, Acrobatics, Investigation. The Scholar role's Stealth pick duplicated a Rogue skill. Her spec leaves the Haki step unresolved on purpose.
- **Additional powers added the same day** (every non-fruit NPC needs one): Tariq and Saeva got Fearsome Fortitude, Kaen Tough Customer, Vesper Cheater Cheater. Chosen options must meet the prerequisites in `data/src/class-features/additional/*.ts` (Iron Fury needs Barbarian 10, Sharp Focus Marksman 10, Plan B Gadgeteer, Full Body Armament level 14 and Armament Adept).
- **Campaign items:** the relics plus Facade's Reinforced Cyborg Shell and Soefra's Stained-Glass Gown are in `data/src/campaign-items/npc-items.json`.

## Serica and Veyl Corven (2026-10-10)

Same method; one script builds both (`build-corven-custom.ts`), specs `serica-spec.json`, `serica-rogue-spec.json`, `veyl-spec.json`, `veyl-brawler-spec.json`. Both are level 12 Humans with a Paramecia fruit, so no additional power. The builder empties legacy `damage.parts` that hold `@scale` (Brawler Unarmed Strike was refused on import until it did).

| NPC | Build | CR | HP | AC |
|---|---|---|---|---|
| Serica Corven | Barbarian 8 Cannoneer / Rogue 4 Swashbuckler, Mercenary, Master at Arms, Buki Buki no Mi | 7 | 161 (override, real 117) | 16 |
| Veyl Corven | Rogue 8 Swashbuckler / Brawler 4 Six Powers Master, Acrobat, Helmsman, Soku Soku no Mi | 6 | 146 (override, real 87) | 18 |

- **Fruit powers** map to compendium creations and features (Barrage, Construct Cannon, Burning Blade, Pistol; Water Walk, Fly, Haste, Thunderwave, Afterimage) spending one Devil Fruit Use of 7; Pon Pon Pon and Play with Fire are at will. Homebrew: Snatch, Freight Train, Call and Response, Speed-Speed (effect adds 90 ft, so live walk speed is 140 with Mobile and Unarmored Movement).
- No Dual Wielder +1 AC is applied automatically (Serica shows 16, 17 while holding two weapons).
- Veyl's Insight (Helmsman) duplicated his Brawler pick, so Brawler took Intimidation. Not played in a real fight.


## Chuckles (2026-10-10)

`build-chuckles-custom.ts`, spec `chuckles-spec.json`. Human Brawler 5 (Sumo Wrestler), Entertainer, Deckhand, no fruit, additional power Armorless Guardian. Scores 19/10/16/8/12/14 (16/10/15/8/12/13 base, Human +1 Str/Con/Cha, level 4 +2 Str). Skills: Acrobatics, Performance, Athletics (expertise from Sumo Stance), Survival, Animal Handling, Perception. Greatclub, Painter's Supplies, Disguise Kit; Performer and Underdog feats.

| NPC | CR | HP | AC |
|---|---|---|---|
| Chuckles | 3 | 105 (override, real 43, DMG CR 3 band 101-115) | 16 (Sumo Stance: 10 + Str + Wis, +1 Duck and Dodge) |

- Live in `OP5E/Circle of Clowns` with the existing `Circus Ring/Chuckles-d-clown.png` token; the old CR 1 stub was replaced. The pipeline embedded the Deckhand role twice; the builder dedupes it.
- The Unarmored Defense effect is rewritten to a custom AC formula so Strength replaces Dexterity. Not played in a real fight.

## Calder Voss (2026-10-10)

`build-calder-custom.ts`, spec `calder-spec.json`. Lunarian Brawler 12 (Six Powers Master), Marine/Soldier, Captain role, no fruit, additional power Flowing Mind. Scores 11/20/14/10/17/12 (10/16/14/10/14/12 base, Lunarian +2 Dex +1 Wis, level 4 and 8 +2 Dex then +2 Wis, level 12 feat Flying Strikes +1 Str). Haki: Color of Armament Novice, Apprentice, and Color of Observation Novice. Enhanced Technique specialties: Shave and Tempest Kick. Feats: Medium Armor Master, Tough, Flying Strikes. Skills: Athletics, Acrobatics, Intimidation, Insight, Persuasion.

| NPC | CR | HP | AC |
|---|---|---|---|
| Calder Voss | 10 | 210 (override, real 87, 111 with Tough, DMG CR 10 band 206-220) | 18 (10 + Dex + Wis) |

- CR pass: attack +10 and about 46 damage a round (Extra Attack plus Flurry of Blows) are CR 10; defenses were about CR 6 to 7, so HP is overridden to the CR 10 band as a solo boss. Spirit DC 16 matches CR 10.
- The Sourcebook has no legendary-action rules, so he has none (the old CR 10 sheet's legendary actions were dropped on the user's say-so).
- Lunarian traits are embedded by hand (the pipeline does not grant them): Flaming Duality and its upgrades, Flame Investure with Fire Bolt, Elemental Armor and Fireball (Con creative ability). Ultimate Duality is level 15.
- Live in `OP5E/Marines`. Art is the user's pin (`Marines/calder-new.jpg`, logged in `docs/art-credits.md`). Not played in a real fight.

## Review fixes (2026-10-10, before release 0.2.13)

- **HP bands corrected.** Earlier overrides used wrong DMG bands. The right ones: CR 3 is 101-115, CR 4 is 116-130, CR 5 is 131-145, CR 10 is 206-220. Chuckles 105, Tariq 105, Cecilia 135, Calder 210 (Chuckles was approved at 78 on the wrong band; change it back in `build-chuckles-custom.ts` if wanted).
- **Kaen:** Active Combatant gives Action Surge and Indomitable one extra use each. **Khael:** Physical Superiority is Strength (Athletics expertise). **Tariq:** third Marksman skill Acrobatics. **Serica:** Martial Adept has 2 d8 superiority dice (short rest) and the maneuvers Precision Attack and Menacing Attack (both spend those dice). **Irik:** art folder case `SharkFin Pirates`, Leather Armor unequipped. **Shin:** the Rogue half's skills and expertise are now merged (Athletics, Deception and Intimidation expertise, Persuasion). **Bards (Jay, Kyle, Soefra):** Bardic Inspiration and Harmonic Vitality regain on a short rest once Font of Inspiration and Font of Vitality apply.
- Judith's Wisdom save is legitimate: Fearsome Fortitude grants proficiency in one saving throw.

## Goru Yamashita (2026-10-10)

`build-goru-custom.ts`, spec `goru-spec.json`. Human Fighter 10 (Samurai), Noble, Master at Arms, no fruit, additional power Tough Customer. Live in `OP5E/Driftroot`. The custom class The Fang, MistFrame, the air-elemental summon and the five Forms are dropped (compendium only, user's choice). Scores are the live-sheet 14/18/14/12/14/13 (no ASIs; all feats). Gear: Odachi, two Katanas (one spare), Light Crossbow, Heavy Longcoat. Feats: Diplomat (Noble), Observant (Master at Arms), Katana Master, Great Weapon Master, Permanent Haki-Imbuement. Fighting Style Great Weapon Fighting. Haki: Armament Novice, Observation Novice. Skills: Persuasion, Insight, Acrobatics, Athletics, History, Intimidation.

- HP 138 (override, real about 75) for the CR 5 band 131-145; AC 16, prof +4, initiative +4. Not played in a real fight; no CR damage bump added.
- Art is the user's pin (`Driftroot Isle/goru-new.jpg`, logged in `docs/art-credits.md`); it only loosely matches the brief.

## Mikey / Morrow (2026-10-10)

`build-mikey-custom.ts` (monster-style, no class build, same pattern as Kanto) writes two actors, imported with `--keep-id` into `OP5E/Driftroot`. **Mikey**: Medium beast, CR 1, AC 13, HP 32, speed 40, scores 14/16/14/6/12/10 (live sheet); Keen Hearing and Smell, Loyal Companion, Bite (2d6 + 2). **Transformation: Morrow** (bonus action, 1 minute, once per short rest) is a real dnd5e transform activity pointing at **Morrow (Mikey transformed)**: Large, CR 3, AC 14, HP 60, STR 18, with Feral Frenzy, Morrow Claw (1d8 + 4), Morrow Bite (2d6 + 4), Rend (extra 2d6) and Spiked Hide (1d4). Verified headless: the polymorph form has Morrow's sheet, Large size, 2x2 Morrow token and 60 HP, and revert restores Mikey.

- The monsters pack has no dog; the traits are hand-authored homebrew feats (no Panther copy). Mikey's HP is below the CR 1 band on purpose (a pet). Not played in a real fight.
- Art: Mikey pin for portrait and token; Morrow pin for his portrait and a head crop as his token (logged in `docs/art-credits.md`).

## Marine Ensign (Armor Mk IV) (2026-10-10)

`build-ensign-custom.ts`, spec `marine-ensign-spec.json`. Augmented (Cyborg) Gadgeteer 9 (Armorer, Guardian model), Marine/Soldier, Role: Deckhand, no fruit, no Haki, additional power Plan B (added 2026-10-11; scores revised the same day, see the audit section). Renamed Mk III to Mk IV on the user's say-so. Scores 10/15/18/20/12/8 (Int 20 Con 16 Dex 14 Str 10 Wis 12 Cha 8, Augmented +2 Con +1 Dex). Mods: Propulsion Armor (level 2, applied to the suit), Armor of Mechanical Strength (level 6, swap in on a long rest). Feats: Heavy Armor Master (level 4), Shield Master (level 8), Mobile (Deckhand). Skills: Athletics, Acrobatics, Arcana, Medicine (Deckhand skills left unchosen: the suit pilots can't take them). Tools: Smith's, Tinker's. No background feat.

| NPC | CR | HP | AC |
|---|---|---|---|
| Marine Ensign (Armor Mk IV) | 7 | 150 (override, real about 81, DMG CR 7 band 146-160) | 20 (Plate 18 + suit +1 + Cyborg +1) |

- The suit is an equippable Plate Armor item (heavy, magical +1 from Propulsion Armor). Cyborg traits embedded by hand. Propulsion Gauntlets (1d8 force, thrown 20/60, Int) and the Palm Laser (a reflavored Flintlock).
- CR pass: bespoke Suit Overcharge feature adds 2d6 weapon damage. Legacy flight, the four legendary actions and Overcharge Beam were dropped (user's choice; the compendium Propulsion Armor gives no flight).
- Live in `OP5E/Marines`. Art is the user's pin (`Marines/marine-ensign-new.jpg`, logged in `docs/art-credits.md`), hand-painted concept, amber glow instead of cyan. Not played in a real fight.

## Commander Leon (2026-10-10)

`build-leon-custom.ts`, specs `leon-spec.json` (Fighter half) and `leon-brawler-spec.json`. Human Fighter 6 (Samurai) / Brawler 6 (Six Powers Master), Marine/Soldier, Role: Captain, fruit Mera Mera no Mi (Logia), no additional power. Scores 11/20/14/11/16/13 (Dex and Wis +2 from the level 4 ASIs, Flying Strikes +1 Dex, Human +1 all). Feats: Medium Armor Master (background), Tough (Captain), Flying Strikes, Permanent Haki-Imbuement. Fighting Style Dueling. Haki: Armament Novice, Observation Novice, Armament Apprentice. Skills: Athletics, Perception, Acrobatics, Survival, Intimidation, Persuasion, Insight, Stealth. Gear: Rapier, Shortsword, Light Crossbow, Heavy Longcoat and Navy Uniform (not worn).

| NPC | CR | HP | AC |
|---|---|---|---|
| Commander Leon | 10 | 210 (override, real about 130, DMG CR 10 band 206-220) | 18 (Brawler Unarmored Defense 10 + Dex + Wis) |

- Fruit: the compendium Mera Mera no Mi item, Logia Elemental Domain, Logia Improved Elemental Domain, Devil Fruit Uses (6, Logia table at level 11), Fruit-Fruit DC 17 (highest modifier is Dex), Ocean's Scorn. Powers are reflavoured creations, one use each: Flame body = Embody Flames, Flame slash = Burning Blade, Fire burst = Fireball, Flame command = Fire Bolt and Wall of Fire.
- All six Rokushiki techniques (level 6). The longcoat gives AC 16, so Leon fights unarmoured; the coat is carried. Phase 2 ignition is the Logia transformation, not a separate form.
- Live in `OP5E/Marines`. Art is the user's pin (`Marines/leon-new.jpg`, logged in `docs/art-credits.md`); it only loosely matches the brief. Not played in a real fight.

## Drez Crown (2026-10-10)

`build-drez-custom.ts`, spec `drez-spec.json`. Human Marksman 10 (Sniper), Marine/Soldier, Role: Captain, no fruit, additional power Sharp Focus (added 2026-10-11). Scores 8/20/15/12/15/10 (corrected 2026-10-11: Human +1 only on Dex, Con and Wis; point-buy 15/14/13/12/10/8 on Dex/Con/Wis/Int/Cha/Str, Light Armor Master Dex +1, level 4 ASI Dex +2, level 8 ASI Dex +1 and Wis +1). Feats: Light Armor Master (background), Alert (Captain). Fighting Style Archery. Deft Explorer: Canny (expertise Perception and Stealth), Roving, Tireless. Haki: Observation Novice, Observation Apprentice. Skills: Perception, Acrobatics, Stealth, Investigation, Insight, Intimidation. Gear: Musket, Dagger, Heavy Longcoat, Explorer's Pack, Firearms Bullets.

| NPC | CR | HP | AC |
|---|---|---|---|
| Drez Crown, Captain of G-45 | 10 | 165 (override, the legacy value; real about 95; the DMG CR 10 band is 206-220, so he is under-tanked) | 17 (Heavy Longcoat) |

- The legacy Copy-Copy Clone is the **Holo-Decoy** gadget feature (bonus action, 60 ft, 2 per short rest, DC 16 Investigation to pick the real one), a bespoke feat with a utility activity; the attack-disadvantage effect is text only. Legacy Marked Target, Displacement Shot, Camouflage Position and Sniper's Patience were dropped for the compendium Sniper kit.
- Live in `OP5E/Marines`, replacing the old stub. Art is the user's pick (`Marines/drez-new.jpg`, token cropped locally), logged in `docs/art-credits.md`. Not played in a real fight.

## Petty Officer Marine (2026-10-11)

`build-petty-officer-custom.ts`, spec `petty-officer-spec.json`. Human Marksman 8 (Sniper; levelled from 4 on 2026-10-11 so Armament Novice is legal), Marine/Soldier, Role: Master at Arms, no fruit, additional power Ricochet Rounds (added 2026-10-11). Scores 8/19/14/10/14/10 (corrected 2026-10-11: Human +1 only on Dex, Con and Wis; point-buy 14/13/13/10/10/8 on Dex/Con/Wis/Int/Cha/Str, ASIs at 4 and 8 Dex +2 each). Feats: Medium Armor Master (background), Lucky (role). Fighting Style Archery. Deft Explorer: Roving. Haki: Armament Novice (added by hand; the pipeline only grants Haki from level 8). Skills: Perception, Athletics, Acrobatics, Stealth, Intimidation, Insight. Gear: Rifle, Cutlass (Master at Arms starting weapon), Dagger, Heavy Longcoat, Explorer's Pack.

| NPC | CR | HP | AC |
|---|---|---|---|
| Petty Officer Marine | 4 | 68 (computed at Marksman 8; the legacy sheet said 45 at CR 2) | 16 (Heavy Longcoat) |

- Legacy Formation Fighting, Basic Haki Training and Steady Aim are replaced by the class kit (Archery, Careful Aim, Exploding Shot, Armament Novice).
- Live in `OP5E/Marines`. Art is the user's local file (`Marines/petty-officer-new.jpg`, a copy of `marine-elite.jpg`, token cropped locally), logged in `docs/art-credits.md`.

## SeaBeast Hermit Crab / Bessy Jr. (2026-10-11)

`build-hermit-crab.ts` (fully custom, same helper pattern as `build-kanto.ts`). Neither the compendium (32 monsters) nor the sourcebook has a sea king stat block (it only says Tier 1 foes include "a few small seakings"), so the user chose a fully custom Gargantuan CR 5 beast. The legacy sheet was a Giant Crocodile copy.

| NPC | CR | HP | AC |
|---|---|---|---|
| SeaBeast - Hermit Crab | 5 | 160 (legacy; DMG CR 5 band is 131-145) | 17 |

- Str 21 Dex 9 Con 17 Int 2 Wis 10 Cha 7, walk 30 / swim 50, token 4x4. Multiattack: Pincer (3d10+5 bludgeoning, grapple DC 16, restrains) and Claw (2d8+5, Str DC 16 or prone). Bonus-action Crush on a grappled target (4d8+5, Str DC 16), Shell Retreat (AC 19, speed 0), Salvaged Shell (nonmagical resistance, shelter for Medium or smaller), Amphibious.
- No "living vessel" feature: passengers are covered only by the shell's total-cover line. Features and numbers were chosen by me when the user had no preference.
- Live in `OP5E/Sea Beasts`, art is the user's Pinterest pick (`Sea Beasts/hermit-crab-new.jpg`, token cropped locally), logged in `docs/art-credits.md`. Not played in a real fight.

## Marine Warship (2026-10-11)

`build-marine-warship.ts`. A vehicle, so no class build: the Galleon from the ships pack plus a mixed broadside from the ship-weapons pack (user's picks: Galleon hull, mixed broadside, generic name).

| Ship | AC | HP | Damage threshold | Speed | Crew |
|---|---|---|---|---|---|
| Marine Warship | 17 | 1200 | 30 | 4.5 mph | 60 crew, 90 passengers, 300 tn cargo |

- Guns: 4 Swivel Guns, 4 18-pounders, 2 36-pounders (one item each with a quantity). The legacy sheet was a Galleon copy with swim speed 0, non-pack cannons (12 and 64-pounder) and three Explosive Cannon feats; all dropped.
- Live in `OP5E/Ships`. There is no vault page for this ship, so no "Foundry build" section. Art is the user's pin (`Ships/marine-warship-new.jpg`, logged in `docs/art-credits.md`). Not tested in a ship fight.
- `dev/harness/import-npc.mjs` creates the vehicle fine but crashes printing its summary (it reads spellcasting numbers a vehicle lacks); the actor itself is correct.

## Alice (2026-10-11)

`build-alice-custom.ts`, specs `alice-spec.json` (Fighter half) and `alice-savant-spec.json`. Lunarian Fighter 6 (Banneret) / Savant 6 (Radiant Superiority), Noble, Role: Master at Arms, no fruit, additional power Burn Baby, Burn (added 2026-10-11), level 12. Scores 8/18/14/10/13/18 (point-buy 15/14/12/13/10/8 on Dex/Cha/Con/Wis/Int/Str; Lunarian Cha +2 and Dex +1; ASIs Fighter 4 and 6 and Savant 4: Dex +2, Cha +2, Con +2). Feats: Diplomat (background), Menacing (role); no ASI feats. Fighting Style Dueling. Haki: Conqueror's Novice and Apprentice (added by hand). Skills: Persuasion, Insight, Athletics, Acrobatics, Intimidation, History; game set: playing cards. Gear: Longsword, Light Crossbow, Dagger, Leather Armor, Explorer's Pack.

| NPC | CR | HP | AC |
|---|---|---|---|
| Alice | 10 | 210 (override, real about 90; legacy 170; DMG CR 10 band 206-220) | 15 (Leather Armor + Dex) |

- The Savant is a paladin-style class (Ardent Soul, smite, Aura of Protection), not a fire caster. Her legacy Fire Bolt and Fireball come from the Lunarian Flame Investure (Fire Bolt, Elemental Armor, Fireball, creative ability Constitution by the race text); the sheet's spellcasting ability is Charisma for the Savant.
- Lunarian traits (Flaming Duality, Omni-Adapted, flight 30) are added by hand as for Calder. The legacy "Unstable Conqueror's Haki" is the Conqueror's Haki chain.
- Second Weapon pick was a Shortsword that the build drops; the user did not choose one.
- Live in `OP5E/Blackhand`. Art is the user's local file (`Blackhand/alice-new.jpg`, from `players/Lunarfold/alice.jpg`, token cropped locally), logged in `docs/art-credits.md`. Not played in a real fight.

## Cassian Valehart (2026-10-11)

`build-cassian-custom.ts`, spec `cassian-spec.json`. Human Bard 8 (College of Eloquence), Noble, Role: Scholar, no fruit, additional power Heart Strings (added 2026-10-11). Scores 8/14/14/11/12/18 (corrected 2026-10-11: Human +1 only on Cha, Dex and Con; point-buy 12/13/13/10/12/8 on Cha/Dex/Con/Int/Wis/Str, cost 20; Silver Tongue Cha +1, Investigator Int +1, level 4 and 8 ASIs Cha +2 each). Feats: Silver Tongue (background), Investigator (role). Haki: Observation Novice (Bard Haki step at level 8). Skills: Persuasion and Insight (expertise), Deception (doubled by Silver Tongue), Investigation (doubled by Investigator), History, Intimidation, Performance; game set: playing cards. Gear: Quarterstaff (Requiem of Clause, baton form), Flute, Leather Armor (the suit, equipped), Diplomat's Pack.

| NPC | CR | HP | AC |
|---|---|---|---|
| Cassian Valehart | 6 | 140 (override, real about 43; legacy 91; DMG CR 6 band 131-145) | 13 (Leather Armor + Dex) |

- Legacy sound powers use compendium creations only (the user's choice): Dissonant Verdict = Shatter, Cease and Desist = Hold Person, Cross-Examiner = Truth Zone, Closing Argument = Bardic Inspiration. Tricks: Vicious Mockery (Silver Tongue), Thunder Bolt, Sonic Boom, Guidance. Creations: Thunderwave, Command, Healing Word, Bane, Shatter, Hold Person, Suggestion, Truth Zone, Counter Creation, Fear, Confusion, Hold Monster. Spell DC 15, attack +7. Objection!, Legal Immunity and the legacy Shift Form were dropped (no compendium match).
- Live in `OP5E/Velencruz`, replacing the old stub. Art is the user's Pinterest pick (`Lex Imperia/cassian-new.jpg`, token cropped locally), found with the Less AI filter and logged in `docs/art-credits.md`. Not played in a real fight.

## Dravos (2026-10-11)

`build-dravos-custom.ts`, spec `dravos-spec.json`. Human Gadgeteer 13 (Alchemist), Sailor, Role: Navigator, eater of the Toneru Toneru no Mi (Tunnel-Tunnel, Paramecia), no Haki, no additional power. Level 13, CR 8. Scores 8/14/14/18/12/9 (corrected 2026-10-11: Human +1 only on Int, Dex and Con; point-buy base Int 13, Dex 12, Con 11, Wis 11, Cha 9, Str 8, cost 16; Keen Mind Int +1; Observant Wis +1; ASIs at 4, 8, 12: Int +3, Con +2, Dex +1). Feats: Observant (background), Keen Mind (role). Mods: Burst Boots (level 2), Awareness Visor (6), Repulsion Shield (10). Skills: Perception, Nature, Arcana, Investigation, Athletics, History. Gear: Flintlock, Maul (the pipe wrench), Explorer's Pack, Carpenter's Tools.

| NPC | CR | HP | AC |
|---|---|---|---|
| Dravos | 8 | 170 (override; legacy value, real about 90; DMG CR 8 band 156-170) | 12 (no armor, Dex 14) |

- Gadgeteer is not a caster (mods plus the Alchemist's Creativity spells); his teleport powers come from the fruit. The compendium fruit item has no activities, so the legacy techniques are reflavoured creations, each spending one of 8 Devil Fruit Uses (level 13 gives 7, Paramecia +1): Get Me Out = Misty Step, Thousand-Mile Tunnel = Dimension Door (500 ft and one passenger, weaker than the legacy party transport), Linked Portals = Vortex Warp (closest match), Wall of Pipes = Wall of Force, Pipe Network = Web, Keep Me High = Levitate, Run Away = Haste, Catch Me = Feather Fall, Blast = Thunderwave. Free tricks: Pipe Vines = Thorn Lash, Wind Pipe = Windblast, Tunnel = Manipulate Earth, Water Hose = Water Flow. Dropped (no compendium match): Redirect, Catch Me If You Can, Pipes Protect Me. Ocean's Scorn and the Fruit-Fruit DC/Attack feat are on the sheet (DC 17).
- The mapping of techniques to creations was my call; the user chose the approach only.
- Live in `OP5E/Blackhand`, replacing the old Archived stub. Art is the user's Pinterest pick (`Blackhand/dravos-new.jpg`, token cropped locally), logged in `docs/art-credits.md`. Not played in a real fight. The audit's hit-dice finding (Gadgeteer d8 in the pack vs d10 in the Sourcebook) applies here; HP is overridden anyway.

## Audit fixes (2026-10-11)

Source: `op5e/reports/sourcebook-validation-meridian-op5e.md` (41 actors, 15 S1 / 37 S2 / 39 S3). Systematic fixes were preferred over per-actor patches.

- **Class data** (`data/src/classes`, verified against `Sourcebook/Chapter 2 Classes/Class Features*.md`): Brawler hit die d8 to d10; Gadgeteer hit die d8 to d10 and saves Con/Int (were Int/Wis); Marksman saves Dex/Wis (were Str/Dex). `test/class-proficiencies.test.mjs` updated; all 171 tests pass. Rebuilt and re-imported from their specs: Calder, Chuckles, Leon, Tyrell, Veyl, Facade, Ensign, Dravos, Drez, Petty Officer. **Not rebuilt** (outside the audited folders, same class data): Amareno, Bosco, Greyhound, Queen, Salvatore (Brawler) and Limonte (Marksman).
- **Pipeline** (`build-from-spec.ts`): the "No Devil Fruit (yet)" placeholder is no longer embedded.
- **Additional powers** (the rule says every non-fruit class build gets one Chapter 7 power; five had none): Alice Burn Baby, Burn; Drez Sharp Focus; Marine Ensign Plan B; Petty Officer Ricochet Rounds; Cassian Heart Strings. The Coast Guard and Pirate Guard (approved default list) stay without one by the user's choice.
- **Human ability score increase is +3 in total** (+2/+1 or +1 on three), not +1 on all six. Corrected on Drez, Leon, Petty Officer, Cassian and Dravos by keeping the +1 on their three key abilities (see their entries). DCs, AC and attacks are unchanged.
- **Devil Fruit Uses:** Cadence 7 (level 12 Paramecia); Serica and Veyl 7 (the script already said 7; re-imported). Irik now has the Fruit-Fruit DC/Attack feat and Ocean's Scorn.
- **Ability score caps (20):** Kaen Str and Con 21 to 20 (no relic raises them); Kyle Cha 22 to 20 and his fruit DC 19 to 18. Kyle's other numbers were not re-derived.
- **Marine Ensign:** Shield Master dropped for a level 8 Int ASI; scores 8/15/16/17/12/8 (was Int 20, not reachable). Heavy Armor Master stays.
- **Petty Officer levelled to Marksman 8** (user's choice) so Armament Novice is legal: CR 4, HP computed (68), Canny (Perception and Stealth expertise), Dex 19, Armament Novice from the pipeline step at level 8.
- **Calder:** the audit's "four ASI uses" finding was a misreading (Dex +2 once, Wis +2 once, Flying Strikes in the level 12 slot). No change.
- **Still open (S2/S3 from the audit):** missing tricks and creations on Drez, Petty Officer, Facade, Ensign, Jay and Kyle; Permanent Haki-Imbuement as a feat; Ensign's missing background feat; Drez AC; Calder's armour feat; Alice's second Fighting Style; Shin's Machiavellian Misfit.

## Browser-test fixes (2026-10-11)

Source: `op5e/reports/browser-test-meridian-op5e.md` (findings and the "Retest after fixes" section).

- **Feature hooks (`scripts/feature-hooks*.mjs`).** `game.user.isActorOwner` is gone in Foundry v13: now `actor.isOwner` (guarded by `test/v13-api.test.mjs`). The hooks recognised features only by the compendium item id, which an embedded copy never keeps (dragged, granted or pipeline-built items get new ids), so Rage, Inner Beast, Flaming Duality, Flame Investure, Bubble Floater, Giant's Endurance, Diamond Soul, Relentless Rage and Combat Medicine never fired on real actors. They now resolve through `canonicalFeatureId` (id, then `_stats.compendiumSource`, then the feat's name). Flaming Duality forms are also recognised by activity name (the pipeline re-ids activities). `spendItemUse` wrote `system.uses.value`, which dnd5e 5.x derives and ignores, so those handlers never spent a use; it now writes `uses.spent` (`usesPatch`). Rage and Inner Beast used `flags.dnd5e.grants.advantage...` keys that do not exist: they now use `system.abilities.<ab>.check|save.roll.mode`, resistances use ADD (mode 2), and the Sulong activity applies its own linked effect.
- **Self and on-use effects are not applied: cause is the Midi-QOL world setting `autoItemEffects: "off"`** (also in `docs/world-defaults.json`). Off means the effect is applied from the "Apply to selected tokens" button in the chat card; the effect data and activity links were already right. With `applyLeave` or `applyRemove` every linked effect is applied by the workflow (verified on 18 actors). Recommendation for a table that wants fully automatic effects: Midi settings, "Auto apply item effects", "Apply, leave button" or "Apply". The module does not change world settings.
- **Fruit and racial creations spend no creation slot.** Sourcebook ch. 6: fruit abilities are paid with Devil Fruit Uses; Flame Investure is a racial trait (Fireball once per long rest, no slot). `spend()` in the Leon, Corven (Serica, Veyl), Dravos and Irik scripts now sets `spellSlot: false` and targets the pool by identifier (`devil-fruit-uses`, so a duplicated actor still spends its own pool; raw item ids broke on duplication). Alice and Calder's Flame Investure creations have `spellSlot: false`. Real casters (Savant, Gadgeteer, Bard) keep slots. `import-npc.mjs` and `sync-npc.mjs` fill slot `value` to `max` after import (the stored value starts at 0). Ceiling: a Flame Investure Fireball used directly from its own item is not limited to once per long rest; the trait's chooser enforces it.
- **Logia Elemental Domain (Leon):** the Elemental Body activity had no use pool. Sourcebook: twice per long rest, so the feat now has 2 uses per long rest (source `data/src/automation/audit-fixes-2.ts`), not a Devil Fruit Use. Applies to every Logia user.
- **Kyle and Malphas transforms:** the Hybrid and Full Beast activities had `transform.mode: "cr"`, which opens a compendium browser on every use. Fixed profiles now use mode `""`.
- **Compendium data:** Ardent Smite (acid, radiant, cold, fire, lightning, necrotic, poison, thunder), Exploding Shot (weapon type, fire, thunder) and Ken Die (slashing) have a damage type or a choice of types. Resistance changes on racial features (Augmented, Fishman, Giant, Lunarian, Merfolk) use ADD, not CUSTOM. Icons: Ensign gauntlet, Morrow spikes, Hermit Crab pincer use existing core icons.
- **Actor fixes:** Gallows, Gallows (Boss) and Petty Officer Heavy Longcoat Dex cap 3 (Medium Armor Master; AC 17); Gallows Boss has Devious Strike; Savant and Gadgeteer creations prepared on Alice, Cadence, Facade, Ensign; Cassian has Song of Life and Death (the Heart Strings power's actual feature); Hermit Crab Pincer applies Grappled and Restrained on a hit; Irik's Amalgamation and Flora summon actors imported (only the Clone existed in the world).
- **Rebuilt and re-synced into `bb-rehearsal`:** Leon, Serica, Veyl, Irik, Dravos, Alice, Calder, Cadence, Facade, Marine Ensign, Gallows, Gallows (Boss), Petty Officer, Morrow, Mikey, Hermit Crab, Drez, Tariq, Goru, Kyle Sollen, Malphas, Cassian. New: Amalgamation, Flora.
- **Not a module bug:** `dice-stats` (1.22.2) throws in its `midi-qol.RollComplete` hook on every damage roll (it reads a Midi workflow field that Midi 13 changed); third-party, nothing to fix here.
- **Notes:** NPC hit dice come from the hit point formula (Tyrell has 23d12 of hit dice, not his 15 class levels); the short-rest dice spending works either way. Heart Strings and Song of Life and Death are text plus a chat card, not automated. Veyl's Afterimage reads AC 28 on the summon actor (not changed).

## Malphas (2026-10-11)

`build-malphas-custom.ts`, `build-malphas-forms.ts`, spec `malphas-spec.json`. Lunarian Brawler 12 (Drunken Master), Wanderer, Role: Navigator, eater of the Tori Tori no Mi, Model: Raicho (mythical zoan), level 12, no additional power (he has a fruit). Scores 10/20/15/12/18/10 (Dex 20 and Wis 18, Charger Con +1, Keen Mind Int +1). Feats: Mobile (background), Keen Mind (role), Charger and Alert. Haki: Armament Novice (8), Observation Novice (10), Armament Apprentice (12). Skills: Insight, Survival, Acrobatics, Stealth, Nature; game set: Dice. Lunarian traits and Flame Investure creations added by hand as for Alice.

| NPC | CR | HP | AC |
|---|---|---|---|
| Malphas | 11 | 215 (override; straight Brawler 12 is about 110; DMG CR 11 band 221-235 at AC 17, AC 19 offsets) | 19 (Unarmored Defense) |

- **Forms (user's decision):** one Hybrid Form and one Full Beast Form only; the legacy Thunderbird Form 1 and Form 2 are retired. Both are standalone transform actors with fixed ids (Hybrid `2bc60ae6457ad287`, Full Beast `c69afdcbedefab3f`), imported with ids kept, in `OP5E/Lunarfolds`. Hybrid: Medium, fly 80, Dex talons 1d8, Hybrid Strikes +prof, temp HP 4 x level. Full Beast: Huge, walk 40, fly 120, Talon 2d8+1d8 lightning, Beak 2d10, Thunder Gust (6d8, DC 17, recharge 5-6), HP 7 x level + Con.
- **Fruit techniques:** only Hybrid and Full Beast (user's choice). The lightning creations that existed (Call Lightning, Lightning Bolt, Thunder Step, Thunderwave, Shatter, Gust of Wind) ride on Malphas, labelled Hybrid Form only, one use each per long rest. Storm Sphere, Storm Door and Ride the Lightning have no pack match and are dropped. 6 Devil Fruit Uses at level 12.
- **CR 11** is my calculation (defence HP 215 at AC 19; offence about 70 damage a round at +10). Not played in a real fight.
- **Legacy:** the old Malphas was renamed `Malphas (legacy)` and stays in Archived; Thunderbird Form 1 and 2 stay archived untouched.
- Art: base is the user's local `Malphas-2.png`; the hybrid and beast are the user's Pinterest pins (see `docs/art-credits.md`). The hybrid pin is not the golden-beaked brief.

## Lunarian Flame Investure fix (2026-10-12)

The Lunarian species now grants its own versions of its three creations (`op5e/data/src/creations/lunarian.ts`): `Fire Bolt (Flame Investure)`, `Elemental Armor (Flame Investure)` and `Fireball (Flame Investure)`. They are always prepared and spend no creation slot, and Elemental Armor and Fireball carry their own once-per-long-rest item use ("you cannot use the same creation again until you finish a long rest"); Fire Bolt is unlimited. `OP5E_CREATION_IDS` in `scripts/feature-ids.mjs` points at the new ids (793b7cd144e0c297, 819850e8b0908d26, db77c79a235f86b5), and Alice and Calder embed these versions. In the live world the three old items were swapped on Alice and Calder, and the two changed scripts were deployed to `Data/modules/op5e/scripts` (backup in `D:/foundry-pi/Foundry/backups/op5e-scripts-before-lunarian-*`). The compendium packs still need a Foundry restart plus `npm run deploy:foundry` before a newly created Lunarian gets the new items from the race. Verified in the live world on scratch clones: Fireball and Elemental Armor each cast once and are then refused, Fire Bolt is unlimited, no slot is spent, a long rest refills both.

## Ligeia Marsh (2026-12-20)

`build-ligeia-custom.ts`, spec `ligeia-spec.json`. Human Bard 11 (College of Swords), Marine/Soldier, Role: Master at Arms, Siren-Siren Fruit (paramecia), Observation Haki Novice and Apprentice, level 11, no additional power (she has a fruit). Scores STR 10, DEX 16, CON 14, INT 10, WIS 12, CHA 20; DC 17.

| NPC | CR | HP | AC |
|---|---|---|---|
| Ligeia Marsh | 11 | 228 (override; Bard 11 formula gives 80; DMG CR 11 band 221-235) | 18 (Marine Officer's Coat base 14 + Dex 3 + 1 from Light Armor Master) |

- **Fruit powers (homebrew):** Lure Song (Wis save, 3/long rest), Wail (30 ft cone, 8d8 thunder, Con save, 3/long rest), Dirge (up to 3 creatures, Wis save, drowsy then asleep, 2/long rest), Every Note Carries (every use is audible 300 ft and wakes sleepers). Plus Devil Fruit Uses (7), the fruit DC item and Ocean's Scorn.
- **CR 11** is my calculation: bespoke Resonant Edge (+2d8 thunder on melee weapon hits) and a two-attack Multiattack at +8 with a +1 rapier. Not played in a real fight.
- Art: Pinterest pin of a One Piece Marine (Tsubame); see `docs/art-credits.md`.

## Captain Grinjaw (2026-12-20)

`build-grinjaw-custom.ts`, spec `grinjaw-spec.json`. Human Barbarian 14 (Path of the Berserker), Pirate, Role: Captain, no Devil Fruit, additional power Full Body Armament (prerequisite level 14 and Armament Adept; the user chose to raise him to level 14 to meet it), Armament Haki Novice, Apprentice, Journeyman and Adept, level 14. Scores STR 20, DEX 10, CON 18, INT 10, WIS 12, CHA 14; boss DC 18.

| NPC | CR | HP | AC |
|---|---|---|---|
| Captain Grinjaw | 12 | 245 (override; Barbarian 14 formula gives 159; DMG CR 12 band 236-250 at AC 17) | 14 (Unarmored Defense; below the CR 12 AC of 17, offset by the top of the HP band) |

- **Homebrew:** Bone-Crushing Grin (+3d8 on melee weapon hits), Booming Challenge (Wis save, 3/long rest), Legendary Resistance (3/day), Hookfang Greataxe (+1).
- **CR 12** is my calculation: about 87 damage a round at +11 before Reckless Attack. Not played in a real fight. He is the same man as the Campaign 1 Hookfang Crew captain; only the art is new.
- Art: Pinterest pin of a hand-drawn bearded brute in a fur-collared coat; see `docs/art-credits.md`.

## Corwin Tally (2026-12-20)

`build-corwin-tally-custom.ts`, spec `corwin-tally-spec.json`. Human Rogue 3 (Inquisitive), Merchant, Role: Scholar, no Devil Fruit, no additional power (user's choice for a minor NPC), level 3. Scores STR 8, DEX 14, CON 10, INT 14, WIS 12, CHA 13.

| NPC | CR | HP | AC |
|---|---|---|---|
| Corwin Tally | 1 | 18 (real class output) | 13 (Leather Armor) |

- **Homebrew:** Lantern Signal only (the hooded-lantern cue to Grinjaw). Everything else is real class output.
- Art: Pinterest pin of the anime character Bach (Classicaloid); an existing character, not original art, used as a stand-in. See `docs/art-credits.md`.
