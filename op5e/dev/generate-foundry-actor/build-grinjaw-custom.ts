// Captain Grinjaw: Human Barbarian 14 (Path of the Berserker), Pirate, Role: Captain, no fruit, Full Body Armament, Armament Haki Adept, CR 12 boss. Built 2026-12-20 for the warship heist.
// Chassis comes from the real pipeline (specs/grinjaw-spec.json). Homebrew: two boss features, a toothed greataxe and a CR balance pass.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { refreshFromPacks } from "./refresh-from-packs.js";
import { embedOwnedItem } from "./compendium-resolver.js";
import { ensureFeatureActivities } from "../../data/helpers/activities.js";
import { generateId } from "../../data/helpers/id.js";
import type { FeatureItem } from "../../data/schemas/feature.js";
import { fullBodyArmamentFeatures } from "../../data/src/class-features/additional/full-body-armament.js";

type Doc = { _id: string; name?: string; type?: string; system: Record<string, any> } & Record<string, any>;
const ACTORS = "../Foundry/actors-json";
const PORTRAIT = process.env.GRINJAW_PORTRAIT ?? "";
const TOKEN = process.env.GRINJAW_TOKEN ?? "";
const DC = 18; // 8 + proficiency (+5) + Strength (+5)
const actor = JSON.parse(readFileSync(`${ACTORS}/grinjaw-chassis.json`, "utf-8")) as Doc;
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
      type: { value: "class", subtype: "" }, requirements: o.requirements ?? "",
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

const ICON = "icons/skills/wounds/injury-face-impact-orange.webp";

// ---- 1. Additional power: Full Body Armament (needs level 14 and Armament Adept, both met)
actor.items.push(...fullBodyArmamentFeatures.map((f) => embedOwnedItem(f as never) as Doc));

// ---- 2. Haki: the pipeline offers Novice three times and Apprentice once; he holds Armament Novice, Apprentice, Journeyman and Adept
{
  const ar = actor.items.filter((i) => /^Color of Armament (Novice|Apprentice)$/.test(i.name ?? ""));
  const names = ["Novice", "Apprentice", "Journeyman", "Adept"];
  ar.forEach((it, k) => actor.items.splice(actor.items.indexOf(it), 1, embedOwnedItem(pack("class-features", `Color of Armament ${names[k]}`) as never) as Doc));
}

// ---- 3. Homebrew boss kit
const grin = feat("homebrew/grinjaw/bone-crushing-grin", "Bone-Crushing Grin", ICON,
  "<p>He laughs as he swings. <em>Balance note: bespoke CR 12 feature, not a class feature.</em> His melee weapon attacks deal an extra 3d8 damage of the weapon's type.</p>",
  { activation: { type: "special", cost: null, condition: "Passive" }, requirements: "" });
grin.effects = [{
  _id: generateId("effect/grinjaw/bone-crushing-grin"), name: "Bone-Crushing Grin", img: ICON, disabled: false, transfer: true,
  changes: [{ key: "system.bonuses.mwak.damage", mode: 2, value: "+3d8", priority: 20 }],
  duration: { startTime: null, seconds: null, rounds: null, turns: null, combat: null }, origin: null, flags: {}, statuses: [], tint: null,
}] as never;
const challenge = feat("homebrew/grinjaw/booming-challenge", "Booming Challenge", ICON,
  `<p>Bonus action. Grinjaw roars a friendly, booming challenge at one creature within 60 feet that can hear him. It makes a DC ${DC} Wisdom saving throw. On a failure it wants the fight with him: for 1 minute it has disadvantage on attack rolls against anyone but Grinjaw, and Grinjaw has advantage on his attacks against it. The effect ends early if Grinjaw attacks someone else. Three uses per long rest.</p>`,
  { activation: { type: "bonus", cost: 1 }, actionType: "save", save: { ability: "wis", dc: DC }, uses: { value: 3, max: "3", per: "lr", recovery: "", prompt: true },
    target: { value: 1, width: null, units: "", type: "creature" }, duration: { value: 1, units: "minute" }, requirements: "" });
const legRes = feat("homebrew/grinjaw/legendary-resistance", "Legendary Resistance (3/Day)", "icons/magic/defensive/shield-barrier-glowing-triangle-magenta.webp",
  "<p>If Grinjaw fails a saving throw, he can choose to succeed instead.</p>",
  { activation: { type: "special", cost: null, condition: "Reaction to a failed save" }, uses: { value: 3, max: "3", per: "day", recovery: "", prompt: true }, requirements: "" });
actor.items.push(grin, challenge, legRes);

const axe = actor.items.find((i) => i.name === "Greataxe")!;
axe.name = "Hookfang Greataxe";
axe.system.attackBonus = "1"; axe.system.magicalBonus = 1; axe.system.properties = { ...(axe.system.properties ?? {}), mgc: true }; axe.system.rarity = "uncommon"; axe.system.equipped = true;
axe.system.description = { value: "<p>A ragged greataxe with a row of shark-like teeth along the back, matching the teeth painted on the bow of his ship. +1 weapon.</p>", chat: "" };
for (const a of Object.values(axe.system.activities ?? {}) as Record<string, any>[]) a.name = "Hookfang Greataxe";
for (const i of actor.items) if (i.name === "Flintlock" && i.system) i.system.equipped = true;

// ---- 4. Cleanup: one Role item, no DAE flags, no legacy @scale damage parts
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

// ---- 5. Numbers
const sys = actor.system;
sys.abilities.str.value = 20; sys.abilities.dex.value = 10; sys.abilities.con.value = 18; sys.abilities.int.value = 10; sys.abilities.wis.value = 12; sys.abilities.cha.value = 14;
sys.abilities.str.proficient = 1; sys.abilities.con.proficient = 1; // Barbarian saves
const SKILL_ABILITY: Record<string, string> = { acr: "dex", ani: "wis", arc: "int", ath: "str", dec: "cha", his: "int", ins: "wis", itm: "cha", inv: "int", med: "wis", nat: "int", prc: "wis", prf: "cha", per: "cha", rel: "int", slt: "dex", ste: "dex", sur: "wis" };
const PROF = new Set(["ath", "itm", "prc", "sur", "per"]); // Pirate (Athletics, Intimidation), Barbarian (Perception, Survival), Captain (Persuasion)
sys.skills = Object.fromEntries(Object.entries(SKILL_ABILITY).map(([k, ab]) => [k, { value: PROF.has(k) ? 1 : 0, ability: ab }]));
sys.traits.armorProf = { value: ["lgt", "med", "shl"], custom: "" };
sys.traits.weaponProf = { value: ["sim", "mar"], custom: "firearms" };
sys.attributes.hp = { value: 245, max: 245, temp: 0, tempmax: 0, formula: "14d12 + 56" }; // the real formula gives 159; overridden to 245 for CR 12 (DMG hp 236-250)
sys.resources = { legact: { value: 0, max: 0 }, legres: { value: 3, max: 3 }, lair: { value: false, initiative: null } };
sys.details.cr = 12; sys.details.level = 14;
sys.details.biography.value = "<p>Captain Grinjaw, the boisterous captain of the Hookfang Crew, once ran the Davy Back Fight at Crake's Maw and met the future Motley Crew there. A huge, cheerful human with a wide toothy grin and a heavy jaw, he treats robbery as a game and laughs politely while he does it. He wants the island's 500 million berries to buy a fleet, and he cannot resist a fair fight once it starts. Teeth are painted along the bow of his ship. He has Armament Haki and no Devil Fruit.</p><p><strong>GM notes:</strong> He waits for Corwin Tally's lantern signal, comes from the side the party is not watching, and knows the party's names and bounties from the informant. The party's share is never mentioned to him; he wants all of it.</p>";
actor.name = "Captain Grinjaw";
if (PORTRAIT) actor.img = PORTRAIT;
if (TOKEN) actor.prototypeToken = { ...(actor.prototypeToken ?? {}), texture: { ...(actor.prototypeToken?.texture ?? {}), src: TOKEN } };

const refreshed = refreshFromPacks(actor.items);
// ---- 6. dnd5e 5.x item uses: recovery period per each feature's description
const RECOVERY: Record<string, "sr" | "lr"> = {
  "Color of Armament Novice": "sr", "Color of Armament Apprentice": "sr", "Color of Armament Journeyman": "sr", "Color of Armament Adept": "sr", "Booming Challenge": "lr",
};
for (const i of actor.items) {
  const period = RECOVERY[i.name ?? ""]; if (!period) continue;
  i.system.uses = { spent: 0, max: String(i.system.uses?.max ?? ""), recovery: [{ period, type: "recoverAll" }] };
}
console.log(`Refreshed ${refreshed.refreshed.length} Grinjaw items; unmatched: ${refreshed.unmatched.join(", ") || "none"}`);
writeFileSync(`${ACTORS}/grinjaw.json`, JSON.stringify(actor, null, 2), "utf-8");
console.log(`Wrote ${ACTORS}/grinjaw.json (${actor.items.length} items)`);
