---
publish: true
---
# Blood & Brine — Campaign Wiki

One Piece D&D campaign encyclopedia: factions, world, timeline, sessions, rules, and reference material.

---

## Factions

**All named characters live under their faction in `World/Factions/`.**

### Lunarfolds (Player Party)

**The player crew — a unit of the Blackhand pirates.**

```dataview
LIST
FROM "World/Factions/Blackhand/Lunarfolds"
```

### Blackhand

**Pirate organization and associated fleet units.**

```dataview
LIST
FROM "World/Factions/Blackhand"
WHERE file.folder = "World/Factions/Blackhand"
```

#### Gentle Giant Pirates

```dataview
LIST
FROM "World/Factions/Blackhand/Gentle Giant Pirates"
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
FROM "World/Factions/Marines"
```

### Motley Crew

**Historical founding crew — members splintered into other factions.**

```dataview
LIST
FROM "World/Factions/Motley Crew"
```

### Decibella Revolutionary

```dataview
LIST
FROM "World/Factions/Decibella Revolutionary"
```

### Spider Nest Pirates

```dataview
LIST
FROM "World/Factions/Spider Nest Pirates"
```

### Soundless 5

**Decibella Kingdom enforcers.**

```dataview
LIST
FROM "World/Factions/Soundless 5"
```

### Mugen Industries

```dataview
LIST
FROM "World/Factions/Mugen Industries"
```

### High Roost Pirates

```dataview
LIST
FROM "World/Factions/High Roost Pirates"
```

### Braveheart Pirates

```dataview
LIST
FROM "World/Factions/Blackhand/Braveheart Pirates"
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
FROM "World/Factions/Bramble & Brothers"
```

### Capone Family

```dataview
LIST
FROM "World/Factions/Capone Family"
```

### Circle of Clowns

```dataview
LIST
FROM "World/Factions/Circle of Clowns"
```

### Decibella Houses

```dataview
LIST
FROM "World/Factions/Decibella Houses"
```

### Donatelli Family

```dataview
LIST
FROM "World/Factions/Donatelli Family"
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
FROM "World/Factions/Marlon Family"
```

### Moulan Family

```dataview
LIST
FROM "World/Factions/Moulan Family"
```

### Royal Flush Gang

```dataview
LIST
FROM "World/Factions/Royal Flush Gang"
```

### Russo Family

```dataview
LIST
FROM "World/Factions/Russo Family"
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
FROM "World/Factions/Sharkfin Pirates"
```

### Tremor

```dataview
LIST
FROM "World/Factions/Tremor"
```

### Underground Fighting Champions

```dataview
LIST
FROM "World/Factions/Underground Fighting Champions"
```

### Unknown

```dataview
LIST
FROM "World/Factions/Unknown"
```

### Velencruz

```dataview
LIST
FROM "World/Factions/Velencruz"
```

### Wind-Takers

```dataview
LIST
FROM "World/Factions/Wind-Takers"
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

## Transcripts

**Episode transcripts** (broadcast/recording unit). Index: [[Transcripts|Transcripts]].

---

## Journals

**In-character or between-session journal entries.** Index: [[Journals|Journals]].
