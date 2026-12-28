# Blood & Brine

Obsidian vault for the **Blood & Brine** One Piece D&D campaign — sessions, world state, factions, rules reference, and episode transcripts.

## Language

**Campaign vault**:
This repository; all material serves the live tabletop campaign.
_Avoid_: PKM vault, general notes repo

**Session**:
A table-play unit. Its note lives in `Sessions/2026/<date>/` and is the record only once grilled; its `## Prep (before play)` section is the DM's plan, never fact.
_Avoid_: Episode (when you mean the table session)

**Episode**:
A broadcast or recording unit; raw transcripts live in `Transcripts/` as `Episode N - …` files.
_Avoid_: Session (when you mean the stream/recording)

**Transcript**:
Raw episode text (`.txt` or `.srt`) in `Transcripts/`; the only evidence of what happened at the table, together with the DM's answers at the grill. Often looped STT garbage with no speaker names.
_Avoid_: Session note

**Outline**:
Pre-session prep document (e.g. `Sessions/This session.md`), including loose prep files (`Session DD-MM-26.md`, `Sesison Prep*`). Never evidence of what happened.
_Avoid_: Recap, session note

**Grill**:
The one-question-at-a-time process in which the DM and an agent turn a transcript into a grilled session note, then update the ledger, older sessions' threads and World pages. Steps in [CLAUDE.md](./CLAUDE.md).
_Avoid_: Polish (the older single-pass write-up)

**Open Threads ledger**:
`Sessions/Open Threads.md`; cross-session table of unresolved plot threads (Live / Needs checking / Resolved), updated after every grill.

**Actor**:
Any named character in the campaign — PC, permanent crew, temporary ally, antagonist, or faction officer. Actor pages live under their faction in `World/Factions/`.
_Avoid_: Character, NPC, Crew member (as folder-based categories)

**Faction**:
A pirate crew, military branch, organization, or named group. Each faction has a folder under `World/Factions/` containing a faction overview page and actor pages for its members. Sub-units (e.g. Lunarfolds under Blackhand) nest as subfolders.
_Avoid_: Treating actors as separate from factions

**World**:
Locations, regions, factions, and lore; notes in `World/`.
_Avoid_: Source (rules text)

**Timeline**:
In-world chronology on the One Piece calendar; notes in `Timeline/` (year subfolders, sort key in filename). Hub: [[Timeline]].
_Avoid_: Session order, episode order

**Timeline entry**:
A dated or sortable note in `Timeline/` with frontmatter `type: event | newspaper | backstory` and `status: draft | canon`. Evidence for table play stays in `Sessions/` and `Transcripts/`; Discord exports are quarries cited in `sources` (channel registry: [[Discord/_index]]; historical paths may reference the retired `Old Notes/` tree).
_Avoid_: Treating timeline text as session canon without checking sources

**Newspaper**:
An in-fiction press article (`type: newspaper` in `Timeline/`); headlines from the campaign world, often extracted from [[Discord/exports/world-lore]]. Listed on [[Timeline]] and the campaign hub.
_Avoid_: Session note, transcript, rules text

**Source**:
Imported One Piece D&D rules reference (DM Guide + Player's Guide) converted from PDFs; notes in `Sourcebook/`.
_Avoid_: World (fiction), Rules (homebrew only)

**Rules**:
Homebrew rules, homebrew items, and campaign-specific mechanics in `Rules/`. Not source-book content.
_Avoid_: Source (imported reference material)

**Devil Fruits**:
Campaign devil fruit registry (image, power, current owner) in `Devil Fruits/`; hub [[Devil Fruits]]. System reference: `Sourcebook/Chapter 6 Devil Fruits/`.
_Avoid_: Rules (folder is homebrew mechanics; fruits are their own registry)

## Factions

All named characters live under their faction in `World/Factions/`. Current factions:

| Faction | Location | Notes |
|---------|----------|-------|
| [[Blackhand Pirates\|Blackhand]] | `World/Factions/Blackhand Pirates/` | Parent pirate organization; contains sub-units |
| [[Lunarfolds]] | `World/Factions/Blackhand Pirates/Lunarfolds/` | Player party crew; Blackhand unit |
| [[Gentle Giant Pirates]] | `World/Factions/Blackhand Pirates/Gentle Giant Pirates/` | Blackhand unit |
| [[Red Maw Pirates]] | `World/Factions/Blackhand Pirates/Red Maw Pirates/` | Blackhand Second Fleet (Goro, Droven) |
| [[Sixfold]] | `World/Factions/Sixfold/` | Mercenary organization |
| [[Marines]] | `World/Factions/World Government/Marines/` | Naval military |
| [[Motley Crew]] | `World/Factions/Pirates/Motley Crew/` | Historical founding crew |
| [[Decibella Revolutionary]] | `World/Factions/Decibella/Decibella Revolutionary/` | Rebellion group |
| [[Spider Nest Pirates]] | `World/Factions/Hook-Line-Sinker Group/Spider Nest Pirates/` | Pirate crew |
| [[Soundless 5]] | `World/Factions/Decibella/Decibella Houses/Soundless 5/` | Decibella Kingdom enforcers |
| [[Mugen Industries]] | `World/Factions/Hook-Line-Sinker Group/Mugen Industries/` | Industrial faction |
| [[High Roost Pirates]] | `World/Factions/Pirates/High Roost Pirates/` | Pirate crew (Jack S. Parrow) |
| [[Lunarians]] | `World/Factions/Lunarians/` | Lunarians (Alice, Malphas, Baptiste) |
| [[Bravehart Pirates]] | `World/Factions/Blackhand Pirates/Bravehart Pirates/` | Blackhand 4th Fleet sub-crew (Mira) |
| [[Guiseppi Family]] | `World/Factions/Guiseppi Family/` | Crime family / syndicate |
| [[Aegir]] | `World/Factions/Aegir/` | |
| [[Bramble & Brothers]] | `World/Shops and Merchants/Bramble & Brothers/` | |
| [[Capone Family]] | `World/Factions/Five Families/Capone Family/` | |
| [[Circle of Clowns]] | `World/Factions/Hook-Line-Sinker Group/Circle of Clowns/` | |
| [[Decibella Houses]] | `World/Factions/Decibella/Decibella Houses/` | |
| [[Donatelli Family]] | `World/Factions/Five Families/Donatelli Family/` | |
| [[Gambino Family]] | `World/Factions/Gambino Family/` | |
| [[Guardians of Sol]] | `World/Factions/Guardians of Sol/` | |
| [[Marlon Family]] | `World/Factions/Five Families/Marlon Family/` | |
| [[Moulan Family]] | `World/Factions/Five Families/Moulan Family/` | |
| [[Royal Flush Gang]] | `World/Factions/Five Families/Royal Flush Gang/` | |
| [[Russo Family]] | `World/Factions/Five Families/Russo Family/` | |
| [[Sand Rats]] | `World/Factions/Sand Rats/` | |
| [[Shadow Guild]] | `World/Factions/Shadow Guild/` | |
| [[Sharkfin Pirates]] | `World/Factions/Pirates/Sharkfin Pirates/` | |
| [[Tremor]] | `World/Factions/Decibella/Decibella Houses/Tremor/` | |
| [[Underground Fighting Champions]] | `World/Factions/Underworld/Underground Fighting Champions/` | |
| [[Unknown]] | `World/Factions/Unknown/` | |
| [[Velencruz]] | `World/Factions/World Noble Families/Velencruz/` | |
| [[Wind-Takers]] | `World/Sidequests/Wind-Takers/` | |
| [[World Government]] | `World/Factions/World Government/` | |
| [[Five Families]] | `World/Factions/Five Families/` | |
| [[Pirates]] | `World/Factions/Pirates/` | |
| [[Hook-Line-Sinker Group]] | `World/Factions/Hook-Line-Sinker Group/` | |
| [[W.G. Animal Reserve]] | `World/Factions/World Government/W.G. Animal Reserve/` | |
| [[Freefield Merchants]] | `World/Factions/Hook-Line-Sinker Group/Freefield Merchants/` | |
| [[Crowe Industries]] | `World/Factions/Hook-Line-Sinker Group/Crowe Industries/` | |
| [[Tusk Pirates]] | `World/Factions/Hook-Line-Sinker Group/Tusk Pirates/` | |
| [[Grinjaw Pirates]] | `World/Factions/Hook-Line-Sinker Group/Grinjaw Pirates/` | |
| [[Decibella]] | `World/Factions/Decibella/` | |
| [[Valehart Family]] | `World/Factions/World Noble Families/Valehart Family/` | |
| [[Underworld]] | `World/Factions/Underworld/` | |
| [[World Noble Families]] | `World/Factions/World Noble Families/` | |
| Unaffiliated | `World/Factions/Unaffiliated/` | Former PCs and unknown-affiliation actors |

**Folder policy (2026-05-31):** Actors live under `World/Factions/` only — do not populate legacy `Characters/`, `Party NPC's/`, or `Crew/` folders.

## Relationships

- A **Session** and an **Episode** often describe the same play but are not always 1:1 (e.g. `Session - 24.5`, split Episode 20 parts).
- A **Session** may have an **Outline**, a **Session** note, and one or more **Transcript** files.
- **Actors** belong to **Factions**; some actors have historical ties to multiple factions (e.g. Motley Crew founding members who joined Sixfold or Marines).
- **World** is in-fiction; **Source** is rules reference; **Rules** is homebrew.
- **Timeline** orders by in-world date (flexible precision), not session or episode number.
- **Newspaper** notes live on the **Timeline**; promote `status` to `canon` after review.

## Flagged ambiguities

- "Session" in conversation may mean the table event or the file in `Sessions/` — default to the table-play unit unless context is about files.
- "Episode" in filenames always means the recording/transcript naming scheme.

## Example dialogue

**DM**: What happened in Session 17?

**Assistant**: I'll read `Transcripts/2026-01-11/Episode 17 - Agony of Choas.txt` and the grilled note's `## Actual play outcomes`. I won't use `## Prep (before play)` as fact, since the prep described fights that were played differently.

**DM**: Where is Riff Sin's page?

**Assistant**: Under `World/Factions/Decibella/Decibella Revolutionary/Riff Sin.md`. I'd search `World/` first, because actors sometimes sit in a different faction folder than expected.

**DM**: What did the Tribune say about G-55?

**Assistant**: I'll read the `type: newspaper` note in `Timeline/` for that date. For what the party did, I'll use transcripts and grilled notes. I won't treat the Tribune as session evidence without a link.
