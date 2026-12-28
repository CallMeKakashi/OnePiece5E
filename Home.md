---
publish: true
---
# Blood & Brine — Campaign Wiki

One Piece D&D campaign encyclopedia: factions, world, timeline, sessions, rules, and reference material.

---

## Factions

**All named characters live under their faction in `World/Factions/`.**

### Parent groups

- [[World Government]]
- [[Five Families]]
- [[Pirates]]
- [[Hook-Line-Sinker Group]]

### Lunarfolds (Player Party)

**The player crew — a unit of the Blackhand pirates.**

```dataview
LIST
FROM "World/Factions/Blackhand Pirates/Lunarfolds"
```

### Blackhand

**Pirate organization and associated fleet units.**

```dataview
LIST
FROM "World/Factions/Blackhand Pirates"
WHERE file.folder = "World/Factions/Blackhand Pirates"
```

#### Red Maw Pirates

```dataview
LIST
FROM "World/Factions/Blackhand Pirates/Red Maw Pirates"
```

#### Gentle Giant Pirates

```dataview
LIST
FROM "World/Factions/Blackhand Pirates/Gentle Giant Pirates"
```

### Sixfold

**Mercenary organization led by Liz.**

```dataview
LIST
FROM "World/Factions/Sixfold"
```

### Marines

```dataview
LIST
FROM "World/Factions/World Government/Marines"
```

### Motley Crew

**Historical founding crew — members splintered into other factions.**

```dataview
LIST
FROM "World/Factions/Pirates/Motley Crew"
```

### Decibella Revolutionary

```dataview
LIST
FROM "World/Factions/Decibella/Decibella Revolutionary"
```

### Spider Nest Pirates

```dataview
LIST
FROM "World/Factions/Hook-Line-Sinker Group/Spider Nest Pirates"
```

### Soundless 5

**Decibella Kingdom enforcers.**

```dataview
LIST
FROM "World/Factions/Decibella/Decibella Houses/Soundless 5"
```

### Mugen Industries

```dataview
LIST
FROM "World/Factions/Hook-Line-Sinker Group/Mugen Industries"
```

### Lunarians

```dataview
LIST
FROM "World/Factions/Lunarians"
```

### High Roost Pirates

```dataview
LIST
FROM "World/Factions/Pirates/High Roost Pirates"
```

### Bravehart Pirates

```dataview
LIST
FROM "World/Factions/Blackhand Pirates/Bravehart Pirates"
```

### Guiseppi Family

```dataview
LIST
FROM "World/Factions/Guiseppi Family"
```

### Aegir

```dataview
LIST
FROM "World/Factions/Aegir"
```

### Bramble & Brothers

```dataview
LIST
FROM "World/Shops and Merchants/Bramble & Brothers"
```

### Capone Family

```dataview
LIST
FROM "World/Factions/Five Families/Capone Family"
```

### Circle of Clowns

```dataview
LIST
FROM "World/Factions/Hook-Line-Sinker Group/Circle of Clowns"
```

### Decibella Houses

```dataview
LIST
FROM "World/Factions/Decibella/Decibella Houses"
```

### Donatelli Family

```dataview
LIST
FROM "World/Factions/Five Families/Donatelli Family"
```

### Gambino Family

```dataview
LIST
FROM "World/Factions/Gambino Family"
```

### Guardians of Sol

```dataview
LIST
FROM "World/Factions/Guardians of Sol"
```

### Marlon Family

```dataview
LIST
FROM "World/Factions/Five Families/Marlon Family"
```

### Moulan Family

```dataview
LIST
FROM "World/Factions/Five Families/Moulan Family"
```

### Royal Flush Gang

```dataview
LIST
FROM "World/Factions/Five Families/Royal Flush Gang"
```

### Russo Family

```dataview
LIST
FROM "World/Factions/Five Families/Russo Family"
```

### Sand Rats

```dataview
LIST
FROM "World/Factions/Sand Rats"
```

### Shadow Guild

```dataview
LIST
FROM "World/Factions/Shadow Guild"
```

### Sharkfin Pirates

```dataview
LIST
FROM "World/Factions/Pirates/Sharkfin Pirates"
```

### Tremor

```dataview
LIST
FROM "World/Factions/Decibella/Decibella Houses/Tremor"
```

### Underground Fighting Champions

```dataview
LIST
FROM "World/Factions/Underworld/Underground Fighting Champions"
```

### Unknown

```dataview
LIST
FROM "World/Factions/Unknown"
```

### Velencruz

```dataview
LIST
FROM "World/Factions/World Noble Families/Velencruz"
```

### Wind-Takers

```dataview
LIST
FROM "World/Sidequests/Wind-Takers"
```

### W.G. Animal Reserve

```dataview
LIST
FROM "World/Factions/World Government/W.G. Animal Reserve"
```

### Freefield Merchants

```dataview
LIST
FROM "World/Factions/Hook-Line-Sinker Group/Freefield Merchants"
```

### Crowe Industries

```dataview
LIST
FROM "World/Factions/Hook-Line-Sinker Group/Crowe Industries"
```

### Tusk Pirates

```dataview
LIST
FROM "World/Factions/Hook-Line-Sinker Group/Tusk Pirates"
```

### Grinjaw Pirates

```dataview
LIST
FROM "World/Factions/Hook-Line-Sinker Group/Grinjaw Pirates"
```

### Decibella

```dataview
LIST
FROM "World/Factions/Decibella"
```

### Valehart Family

```dataview
LIST
FROM "World/Factions/World Noble Families/Valehart Family"
```

### Underworld

```dataview
LIST
FROM "World/Factions/Underworld"
```

### Unaffiliated

```dataview
LIST
FROM "World/Factions/Unaffiliated"
```

---

## Monster Manual

**Campaign creatures and NPC stat blocks** — live Foundry sheets via [[Monster Manual|Monster Manual index]].

```dataview
LIST
FROM "Monster Manual"
WHERE file.name != "Home"
SORT file.name ASC
```

---

## Devil Fruits

**Campaign devil fruit registry** — image, power, and current owner. Index: [[Devil Fruits|Devil Fruits]].

```dataview
TABLE owner, status
FROM "Devil Fruits"
WHERE file.name != "Devil Fruits"
SORT file.name ASC
```

---

## Rules

**Homebrew systems, rulings, and campaign-specific mechanics**

- Inspiration
- Inventions (see [[Sourcebook/Sourcebook|Sourcebook]] Ch. 4–6)

---

## World

**Islands, regions, and locations**

```dataview
LIST
FROM "World"
WHERE file.folder = "World"
```

### World Map

```dataview
LIST
FROM "World/World Map"
WHERE file.folder = "World/World Map"
```

### East Blue

```dataview
LIST
FROM "World/World Map/East Blue"
SORT file.name ASC
```

### Grand Line

```dataview
LIST
FROM "World/World Map/Grand Line"
SORT file.name ASC
```

### North Blue

```dataview
LIST
FROM "World/World Map/North Blue"
SORT file.name ASC
```

### South Blue

```dataview
LIST
FROM "World/World Map/South Blue"
SORT file.name ASC
```

---

## Timeline

**In-world chronology** (events, newspapers, and backstory). Full index: [[Timeline|Timeline]].

---

## Newspapers

**In-fiction headlines and editions.** Full chronology: [[Timeline|Timeline]].

```dataview
TABLE in_world_label, publication, status
FROM "Timeline"
WHERE type = "newspaper"
SORT file.name ASC
```

---

## Sourcebook

**One Piece D&D reference** (DM Guide + Player's Guide, converted from PDFs)

```dataview
LIST
FROM "Sourcebook"
WHERE file.folder = "Sourcebook"
```

---

## Sessions

**Table-play session notes**

```dataview
LIST
FROM "Sessions"
```

---

## Journals

**In-character or between-session journal entries.** Index: [[Journals|Journals]].
