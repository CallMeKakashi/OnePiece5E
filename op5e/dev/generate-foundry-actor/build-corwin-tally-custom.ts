// Corwin Tally: Human Rogue 3 (Inquisitive), Merchant, the paymaster's clerk and informant, CR 1. Built 2026-12-20 for the warship heist.
// Chassis comes from the real pipeline (specs/corwin-tally-spec.json). Homebrew: Lantern Signal only; the numbers are the real class output.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { refreshFromPacks } from "./refresh-from-packs.js";
import { embedOwnedItem } from "./compendium-resolver.js";
import { ensureFeatureActivities } from "../../data/helpers/activities.js";
import { generateId } from "../../data/helpers/id.js";
import type { FeatureItem } from "../../data/schemas/feature.js";

type Doc = { _id: string; name?: string; type?: string; system: Record<string, any> } & Record<string, any>;
const ACTORS = "../Foundry/actors-json";
const PORTRAIT = process.env.CORWIN_PORTRAIT ?? "";
const TOKEN = process.env.CORWIN_TOKEN ?? "";
const DC = 11;
const actor = JSON.parse(readFileSync(`${ACTORS}/corwin-tally-chassis.json`, "utf-8")) as Doc;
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

const ICON = "icons/sundries/lights/lantern-iron-yellow.webp";

// ---- 1. Homebrew: the lantern signal that sells the party out
const signal = feat("homebrew/corwin-tally/lantern-signal", "Lantern Signal", ICON,
  "<p>Action. From the stern gallery, Corwin uncovers a hooded lantern and flashes it twice, holding the second flash for a count of ten. A ship waiting within a mile, with a lookout watching for it, sees it clearly in the mist. This is Captain Grinjaw's cue to close in. Corwin sends it once he has seen that the vault is empty. If he is stopped before then, the signal never goes out.</p>",
  { activation: { type: "action", cost: 1 }, range: { value: 5280, long: null, units: "ft" }, requirements: "" });
actor.items.push(signal);

// ---- 2. Cleanup: no DAE flags, no legacy @scale damage parts
for (const i of actor.items) {
  for (const e of (i.effects ?? []) as Record<string, any>[]) if (e.flags) delete e.flags.dae;
  const parts = i.system?.damage?.parts;
  if (Array.isArray(parts) && JSON.stringify(parts).includes("@scale") && Object.keys(i.system.activities ?? {}).length) i.system.damage.parts = [];
}

// ---- 3. Numbers (real class output: Rogue 3, 18 hp, AC 13)
const sys = actor.system;
sys.abilities.str.value = 8; sys.abilities.dex.value = 14; sys.abilities.con.value = 10; sys.abilities.int.value = 14; sys.abilities.wis.value = 12; sys.abilities.cha.value = 13;
sys.abilities.dex.proficient = 1; sys.abilities.int.proficient = 1; // Rogue saves
const SKILL_ABILITY: Record<string, string> = { acr: "dex", ani: "wis", arc: "int", ath: "str", dec: "cha", his: "int", ins: "wis", itm: "cha", inv: "int", med: "wis", nat: "int", prc: "wis", prf: "cha", per: "cha", rel: "int", slt: "dex", ste: "dex", sur: "wis" };
const SKILLS: Record<string, number> = { dec: 2, inv: 2, ins: 1, prc: 1, ste: 1, slt: 1 }; // Merchant (Deception, Insight), Rogue (Investigation, Perception, Stealth, Sleight of Hand), expertise Deception and Investigation
sys.skills = Object.fromEntries(Object.entries(SKILL_ABILITY).map(([k, ab]) => [k, { value: SKILLS[k] ?? 0, ability: ab }]));
sys.traits.armorProf = { value: ["lgt"], custom: "" };
sys.traits.weaponProf = { value: ["sim"], custom: "hand crossbows, longswords, rapiers, shortswords" };
sys.traits.toolProf = { value: [], custom: "calligrapher's tools, thieves' tools" };
for (const i of actor.items) if (["Leather Armor", "Shortsword", "Shortbow"].includes(i.name ?? "") && i.system) i.system.equipped = true;
sys.details.cr = 1; sys.details.level = 3;
sys.details.biography.value = "<p>Corwin Tally is the paymaster's clerk aboard the warship: a thin, nervous man in his forties, in debt, who enters the vault level and the paymaster's office but holds no key. He sold the same tip about the money to Captain Grinjaw, and he plays both sides. After he finds the vault empty he flashes a hooded lantern from the stern gallery (twice, the second held for a count of ten) so Grinjaw will close in. He has one chance to send it; if he is dealt with first the signal never goes out. He will beg, bargain and lie to survive, and gives up everything he knows the moment he is cornered.</p>";
actor.name = "Corwin Tally";
if (PORTRAIT) actor.img = PORTRAIT;
if (TOKEN) actor.prototypeToken = { ...(actor.prototypeToken ?? {}), texture: { ...(actor.prototypeToken?.texture ?? {}), src: TOKEN } };

const refreshed = refreshFromPacks(actor.items);
for (const i of actor.items) if (i.name === "Cunning Action" || i.name === "Sneak Attack") i.system.requirements ??= "";
console.log(`Refreshed ${refreshed.refreshed.length} Corwin items; unmatched: ${refreshed.unmatched.join(", ") || "none"}`);
writeFileSync(`${ACTORS}/corwin-tally.json`, JSON.stringify(actor, null, 2), "utf-8");
console.log(`Wrote ${ACTORS}/corwin-tally.json (${actor.items.length} items)`);
