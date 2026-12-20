// Ligeia Marsh: Human Bard 11 (College of Swords), Marine lieutenant, Siren-Siren Fruit (paramecia), CR 11. Built 2026-12-20 for the warship heist.
// Chassis comes from the real pipeline (specs/ligeia-spec.json). Homebrew: the three fruit powers, Every Note Carries, and a CR balance pass.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { refreshFromPacks } from "./refresh-from-packs.js";
import { embedOwnedItem } from "./compendium-resolver.js";
import { ensureFeatureActivities, ensureItemActivities } from "../../data/helpers/activities.js";
import { generateId } from "../../data/helpers/id.js";
import type { FeatureItem } from "../../data/schemas/feature.js";
import creations from "../../data/src/creations/index.js";

type Doc = { _id: string; name?: string; type?: string; system: Record<string, any> } & Record<string, any>;
const ACTORS = "../Foundry/actors-json";
const PORTRAIT = process.env.LIGEIA_PORTRAIT ?? "";
const TOKEN = process.env.LIGEIA_TOKEN ?? "";
const DC = 17; // 8 + proficiency (+4) + Charisma (+5)
const actor = JSON.parse(readFileSync(`${ACTORS}/ligeia-chassis.json`, "utf-8")) as Doc;
const pack = (p: string, name: string): Doc => {
  const dir = `packs-src/${p}`;
  for (const f of readdirSync(dir)) {
    const d = JSON.parse(readFileSync(`${dir}/${f}`, "utf-8"));
    if (d.name === name) return d;
  }
  throw new Error(`${p}/${name} not found`);
};

function feat(idPath: string, name: string, img: string, description: string, o: {
  activation: { type: string; cost: number | null; condition?: string };
  actionType?: string; damage?: [string, string][]; save?: { ability: string; dc: number };
  uses?: Doc; range?: Doc; target?: Doc; duration?: Doc; requirements?: string;
}): Doc {
  return embedOwnedItem(ensureFeatureActivities({
    _id: generateId(idPath), name, type: "feat", img,
    system: {
      description: { value: description, chat: "" }, source: { book: "Blood & Brine homebrew", page: "", custom: "", license: "" },
      type: { value: "class", subtype: "" }, requirements: o.requirements ?? "Siren-Siren Fruit",
      activation: { type: o.activation.type, cost: o.activation.cost, condition: o.activation.condition ?? "" },
      duration: o.duration ?? { value: null, units: "" }, target: o.target ?? { value: null, width: null, units: "", type: "" },
      range: o.range ?? { value: 60, long: null, units: "ft" }, uses: o.uses ?? { value: null, max: "", per: null, recovery: "", prompt: true },
      actionType: o.actionType ?? "", damage: { parts: o.damage ?? [], versatile: "" },
      save: o.save ? { ability: o.save.ability, dc: o.save.dc, scaling: "flat" } : { ability: "", dc: null, scaling: "spell" },
      chatFlavor: "", recharge: { value: null, charged: false },
    },
    effects: [], flags: {}, folder: null, sort: 0, ownership: { default: 0 },
    _stats: { compendiumSource: null, duplicateSource: null, coreVersion: "13", systemId: "dnd5e", systemVersion: "5.1.10", createdTime: null, modifiedTime: null, lastModifiedBy: null },
  } as unknown as FeatureItem) as never) as Doc;
}
const ICON = "icons/magic/sonic/projectile-sound-rings-wave.webp";

// ---- 1. Siren-Siren Fruit replaces the Paramecia template
const template = actor.items.find((i) => i.name?.includes("Paramecia Devil Fruit"));
if (!template) throw new Error("Ligeia chassis is missing the Paramecia Devil Fruit template");
actor.items = actor.items.filter((i) => i !== template);

const fruit = feat("homebrew/ligeia/siren-siren-fruit", "Siren-Siren Fruit (Paramecia)", ICON,
  "<p>A paramecia that turns voice into attention and feeling. Ligeia's song works on what a listener <em>feels</em> and where they <em>look</em>, not on what they are ordered to do, so it can pull, hurt and lull but never command. <strong>Limits:</strong> only creatures that can hear her are affected (earplugs, deafness or a loud enough noise protects them). Every use is loud (see Every Note Carries). Drawback: Ocean's Scorn (she cannot swim).</p>",
  { activation: { type: "special", cost: null, condition: "Passive" } });
const lure = feat("homebrew/ligeia/lure-song", "Siren-Siren: Lure Song", ICON,
  `<p>Action. Ligeia sings a slow, beautiful phrase. Each creature of her choice within 60 feet that can hear her makes a DC ${DC} Wisdom saving throw. On a failure it is lured: for 1 minute it must use its movement on each of its turns to move toward her by the safest route, and it has disadvantage on attack rolls against anyone but her. A lured creature repeats the save at the end of each of its turns, and the effect ends early if it takes damage from anyone other than Ligeia. A creature that succeeds is immune to Lure Song for 24 hours. Three uses per long rest.</p>`,
  { activation: { type: "action", cost: 1 }, actionType: "save", save: { ability: "wis", dc: DC }, uses: { value: 3, max: "3", per: "lr", recovery: "", prompt: true },
    target: { value: null, width: null, units: "", type: "creature" }, duration: { value: 1, units: "minute" } });
const wail = feat("homebrew/ligeia/wail", "Siren-Siren: Wail", ICON,
  `<p>Action. Ligeia screams. Each creature in a 30-foot cone makes a DC ${DC} Constitution saving throw, taking 8d8 thunder damage on a failure or half as much on a success. On a failure the creature is also deafened until the end of its next turn. Three uses per long rest.</p>`,
  { activation: { type: "action", cost: 1 }, actionType: "save", save: { ability: "con", dc: DC }, damage: [["8d8", "thunder"]], uses: { value: 3, max: "3", per: "lr", recovery: "", prompt: true },
    range: { value: null, units: "self" }, target: { value: 30, width: null, units: "ft", type: "cone" } });
const dirge = feat("homebrew/ligeia/dirge", "Siren-Siren: Dirge", ICON,
  `<p>Action. Ligeia hums a low, tired lullaby. Up to three creatures she can see within 60 feet that can hear her make a DC ${DC} Wisdom saving throw. On a failure a creature is drowsy: its speed is halved and it has disadvantage on attack rolls and ability checks until the end of its next turn. If it fails a second save at the end of that turn it falls asleep until it takes damage or is shaken awake (1 minute at most). Two uses per long rest.</p>`,
  { activation: { type: "action", cost: 1 }, actionType: "save", save: { ability: "wis", dc: DC }, uses: { value: 2, max: "2", per: "lr", recovery: "", prompt: true },
    target: { value: 3, width: null, units: "", type: "creature" }, duration: { value: 1, units: "minute" } });
const loud = feat("homebrew/ligeia/every-note-carries", "Every Note Carries", ICON,
  "<p>Passive. Every use of a Siren-Siren power can be heard clearly for 300 feet and wakes any creature within 100 feet that is asleep from sleep or drowsiness (not from magic sleep). Across a ship at dawn with the mist down, that is every sailor aboard. Ligeia will not use her fruit lightly while she wants the ship quiet.</p>",
  { activation: { type: "special", cost: null, condition: "Passive" } });
actor.items.push(fruit, lure, wail, dirge, loud);
for (const n of ["Devil Fruit Uses", "Devil Fruit Ability Check, Fruit-Fruit DC and Attack", "Ocean's Scorn"]) actor.items.push(embedOwnedItem(pack("feats", n) as never) as Doc);
{ // Devil Fruit Uses (Sourcebook Ch. 6): one per odd level (6 at level 11) + 1 for Paramecia = 7, long rest
  const dfu = actor.items.find((i) => i.name === "Devil Fruit Uses")!;
  dfu.system.uses = { spent: 0, max: "7", recovery: [{ period: "lr", type: "recoverAll" }] };
  dfu.system.description.value += "<p>Ligeia (level 11, Paramecia): 6 uses from level + 1 for Paramecia = 7. Regain all on a long rest.</p>";
}

// ---- 2. Haki: the pipeline offers Novice twice; the second pick is the Observation upgrade to Apprentice
const novice = actor.items.filter((i) => i.name === "Color of Observation Novice");
if (novice.length === 2) actor.items.splice(actor.items.indexOf(novice[1]), 1, embedOwnedItem(pack("class-features", "Color of Observation Apprentice") as never) as Doc);

// ---- 3. CR 11 bespoke: resonant blade, multiattack, officer's coat
const bladeHum = feat("homebrew/ligeia/resonant-edge", "Resonant Edge", "icons/weapons/swords/sword-guard-purple.webp",
  "<p>Her blade hums on the note she hums. <em>Balance note: bespoke CR 11 feature, not a class feature.</em> Her rapier attacks deal an extra 2d8 thunder damage.</p>",
  { activation: { type: "special", cost: null, condition: "Passive" }, requirements: "" });
bladeHum.effects = [{
  _id: generateId("effect/ligeia/resonant-edge"), name: "Resonant Edge", img: "icons/weapons/swords/sword-guard-purple.webp", disabled: false, transfer: true,
  changes: [{ key: "system.bonuses.mwak.damage", mode: 2, value: "+2d8", priority: 20 }],
  duration: { startTime: null, seconds: null, rounds: null, turns: null, combat: null }, origin: null, flags: {}, statuses: [], tint: null,
}] as never;
const multiattack = feat("homebrew/ligeia/multiattack", "Multiattack", "icons/skills/melee/strike-slashes-orange.webp",
  "<p>Ligeia makes two attacks with her rapier. She can replace one attack with a cantrip. <em>Balance note: bespoke boss feature; a Bard 11 has no Extra Attack on its own.</em></p>",
  { activation: { type: "special", cost: null, condition: "Part of the Attack action" }, requirements: "" });
actor.items.push(bladeHum, multiattack);

const rapier = actor.items.find((i) => i.name === "Rapier")!;
rapier.name = "Lieutenant's Rapier";
rapier.system.attackBonus = "1"; rapier.system.magicalBonus = 1; rapier.system.properties = { ...(rapier.system.properties ?? {}), mgc: true }; rapier.system.rarity = "uncommon"; rapier.system.equipped = true;
for (const a of Object.values(rapier.system.activities ?? {}) as Record<string, any>[]) a.name = "Lieutenant's Rapier";
const coat = actor.items.find((i) => i.name === "Leather Armor")!;
coat.name = "Marine Officer's Coat"; coat.system.armor = { value: 14 }; coat.system.equipped = true;
coat.system.description = { value: "<p>A navy-blue officer's coat of oiled leather, cut like a uniform. Light armour, base AC 14. <em>Balance note: bespoke AC so Ligeia reaches the CR 11 band (14 + 3 Dex = 17).</em></p>", chat: "" };

// ---- 4. Spellcasting: Bard 11 full caster, 4/3/3/3/2/1 slots, creations from the real list
const creation = (name: string) => {
  const c = (creations as Doc[]).find((x) => x.name === name);
  if (!c) throw new Error(`Creation not found: ${name}`);
  let doc = structuredClone(c) as Doc;
  doc.system.preparation = { mode: "prepared", prepared: true };
  doc = ensureItemActivities(doc as never) as Doc;
  return embedOwnedItem(doc as never) as Doc;
};
const TRICKS = ["Vicious Mockery", "Guidance", "Prestidigitation"];
const SPELLS = ["Healing Word", "Charm Person", "Thunderwave", "Sleep", "Shatter", "Hold Person", "Mirror Image", "Suggestion", "Fear", "Compulsion", "Confusion", "Greater Invisibility", "Dimension Door", "Hold Monster"];
actor.items.push(...TRICKS.map(creation), ...SPELLS.map(creation));

// ---- 5. Cleanup: one Role item, no DAE flags, no legacy @scale damage parts
const seen = new Set<string>();
actor.items = actor.items.filter((i) => {
  if (!i.name?.startsWith("Role: ")) return true;
  if (seen.has(i.name)) return false;
  seen.add(i.name); return true;
});
for (const i of actor.items) {
  for (const e of (i.effects ?? []) as Record<string, any>[]) if (e.flags) delete e.flags.dae;
  const parts = i.system?.damage?.parts;
  if (Array.isArray(parts) && JSON.stringify(parts).includes("@scale") && Object.keys(i.system.activities ?? {}).length) i.system.damage.parts = [];
}

// ---- 6. Numbers
const sys = actor.system;
sys.abilities.str.value = 10; sys.abilities.dex.value = 16; sys.abilities.con.value = 14; sys.abilities.int.value = 10; sys.abilities.wis.value = 12; sys.abilities.cha.value = 20;
sys.abilities.dex.proficient = 1; sys.abilities.cha.proficient = 1; // Bard saves
const SKILL_ABILITY: Record<string, string> = { acr: "dex", ani: "wis", arc: "int", ath: "str", dec: "cha", his: "int", ins: "wis", itm: "cha", inv: "int", med: "wis", nat: "int", prc: "wis", prf: "cha", per: "cha", rel: "int", slt: "dex", ste: "dex", sur: "wis" };
const SKILLS: Record<string, number> = { prf: 2, prc: 2, itm: 2, ins: 2, ath: 1 }; // expertise: Performance, Perception, Intimidation, Insight; Athletics from Marine/Soldier; the rest from Jack of All Trades
sys.skills = Object.fromEntries(Object.entries(SKILL_ABILITY).map(([k, ab]) => [k, { value: SKILLS[k] ?? 0.5, ability: ab }]));
sys.traits.armorProf = { value: ["lgt"], custom: "" };
sys.traits.weaponProf = { value: ["sim"], custom: "hand crossbows, longswords, rapiers, shortswords, firearms" };
sys.attributes.spellcasting = "cha";
sys.spells = Object.fromEntries([4, 3, 3, 3, 2, 1, 0, 0, 0].map((max, i) => [`spell${i + 1}`, { value: max, max }]));
sys.attributes.movement.swim = 0; // devil fruit user: cannot swim
sys.attributes.hp = { value: 228, max: 228, temp: 0, tempmax: 0, formula: "11d8 + 22" }; // the real formula gives 80; overridden to 228 for CR 11 (DMG hp 221-235)
sys.details.cr = 11; sys.details.level = 11;
sys.details.biography.value = "<p>Lieutenant Ligeia Marsh, a disciplined, quiet Marine officer in her thirties, commands the warship carrying the island's tax money. She hums while she works. Passed over for promotion and wanting a captaincy, she trusts her own ear a little too much. She is respected by her crew rather than loved. Her Siren-Siren Fruit (paramecia) works on attention and emotion: Lure Song pulls, Wail hurts, Dirge lulls, and every use is loud. She fights with a lieutenant's rapier and has begun to sense people through her Observation Haki.</p><p><strong>GM notes:</strong> Her fruit needs hearing; she will not use it casually while the ship is meant to stay quiet. She cannot swim.</p>";
actor.name = "Ligeia Marsh";
if (PORTRAIT) actor.img = PORTRAIT;
if (TOKEN) actor.prototypeToken = { ...(actor.prototypeToken ?? {}), texture: { ...(actor.prototypeToken?.texture ?? {}), src: TOKEN } };

const refreshed = refreshFromPacks(actor.items);
// ---- 7. dnd5e 5.x item uses: recovery period per each feature's description
const RECOVERY: Record<string, "sr" | "lr"> = {
  "Color of Observation Novice": "sr", "Color of Observation Apprentice": "sr",
  "Siren-Siren: Lure Song": "lr", "Siren-Siren: Wail": "lr", "Siren-Siren: Dirge": "lr", "Devil Fruit Uses": "lr",
};
for (const i of actor.items) {
  const period = RECOVERY[i.name ?? ""]; if (!period) continue;
  i.system.uses = { spent: 0, max: String(i.system.uses.max), recovery: [{ period, type: "recoverAll" }] };
}
for (const i of (actor.items as Doc[])) if (i.type === "spell" && i.system?.preparation?.mode === "prepared") i.system.preparation.prepared = true; // NPC: every creation is ready
console.log(`Refreshed ${refreshed.refreshed.length} Ligeia items; unmatched: ${refreshed.unmatched.join(", ") || "none"}`);
writeFileSync(`${ACTORS}/ligeia.json`, JSON.stringify(actor, null, 2), "utf-8");
console.log(`Wrote ${ACTORS}/ligeia.json (${actor.items.length} items)`);
