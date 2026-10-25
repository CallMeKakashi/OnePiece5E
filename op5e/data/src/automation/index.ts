import type { Spec } from "../../helpers/spec.js";
import { classFeatureSpecs } from "./class-features.js";
import { classFeatureSpecs2 } from "./class-features-2.js";
import { featItemSpecs } from "./feats-items.js";
import { creationSpecs1 } from "./creations-1.js";
import { creationSpecs2 } from "./creations-2.js";
import { creationSpecs3 } from "./creations-3.js";
import { creationSpecs4 } from "./creations-4.js";
import { creationSpecs5 } from "./creations-5.js";
import { creationSpecs6 } from "./creations-6.js";
import { creationSpecs7 } from "./creations-7.js";
import { summonSpecs } from "./summons.js";
import { classContentSpecs } from "./class-content.js";
import { shipGearSpecs } from "./ship-gear.js";

/** "pack/Item Name" -> hand-written automation. See helpers/spec.ts. */
export const AUTOMATION: Record<string, Spec> = { ...classFeatureSpecs, ...classFeatureSpecs2, ...featItemSpecs, ...creationSpecs1, ...creationSpecs2, ...creationSpecs3, ...creationSpecs4, ...creationSpecs5, ...creationSpecs6, ...creationSpecs7, ...summonSpecs, ...shipGearSpecs, ...classContentSpecs };
import { sourcebookRuleSpecs } from "./sourcebook-rules.js"; Object.assign(AUTOMATION, sourcebookRuleSpecs);
import { workASpecs } from "./work-a.js"; Object.assign(AUTOMATION, workASpecs);

import { optionSpecs } from "./options.js"; Object.assign(AUTOMATION, optionSpecs);
import { workGSpecs } from "./work-g.js"; Object.assign(AUTOMATION, workGSpecs);
import { unarmedSpecs } from "./unarmed.js"; Object.assign(AUTOMATION, unarmedSpecs);
import { weaponMasterSpecs } from "./weapon-masters.js"; Object.assign(AUTOMATION, weaponMasterSpecs);
import { simpleBonusSpecs, batch1Specs, batch2Specs, batch3Specs } from "./simple-bonuses.js"; Object.assign(AUTOMATION, simpleBonusSpecs, batch1Specs, batch2Specs, batch3Specs);
import { batch4Specs } from "./text-batch4.js"; Object.assign(AUTOMATION, batch4Specs);
import { batch5Specs } from "./text-batch5.js"; Object.assign(AUTOMATION, batch5Specs);
import { batch6Specs } from "./text-batch6.js"; Object.assign(AUTOMATION, batch6Specs);
import { batch7Specs } from "./text-batch7.js"; Object.assign(AUTOMATION, batch7Specs);
import { eightImpactsSpecs } from "./eight-impacts.js"; Object.assign(AUTOMATION, eightImpactsSpecs);
import { auraSpecs } from "./auras.js"; Object.assign(AUTOMATION, auraSpecs);   // token-attached auras replace the earlier buttons
import { effectsPackSpecs } from "./effects-pack.js"; Object.assign(AUTOMATION, effectsPackSpecs);
import { atlItemSpecs } from "./atl-items.js"; Object.assign(AUTOMATION, atlItemSpecs);   // light, night vision and disguise through ATL
import { auditFixSpecs0 } from "./audit-fixes-0.js"; Object.assign(AUTOMATION, keepEarlier(auditFixSpecs0));
import { auditFixSpecs1 } from "./audit-fixes-1.js"; Object.assign(AUTOMATION, keepEarlier(auditFixSpecs1));
import { auditFixSpecs2 } from "./audit-fixes-2.js"; Object.assign(AUTOMATION, keepEarlier(auditFixSpecs2));
import { auditFixSpecs3 } from "./audit-fixes-3.js"; Object.assign(AUTOMATION, keepEarlier(auditFixSpecs3));
import { auditFixSpecs4 } from "./audit-fixes-4.js"; Object.assign(AUTOMATION, keepEarlier(auditFixSpecs4));

import { auditFixSpecs } from "./audit-fixes.js"; Object.assign(AUTOMATION, auditFixSpecs);   // audit fixes replace earlier specs

/** An audit fix replaces the whole earlier spec. When the fix brings no effects or no uses of its own, keep the ones the earlier simple-bonus or text-batch spec gave the same feature; otherwise the bonus or the use count silently disappears. */
function keepEarlier(fixes: typeof auditFixSpecs3): typeof auditFixSpecs3 {
  const early: Record<string, Spec> = { ...simpleBonusSpecs, ...batch1Specs, ...batch2Specs, ...batch3Specs, ...batch4Specs, ...batch5Specs, ...batch6Specs, ...batch7Specs };
  return Object.fromEntries(Object.entries(fixes).map(([k, v]) => {
    const e = early[k];
    return [k, e ? { ...v, ...(e.extraEffects?.length && !v.extraEffects?.length ? { extraEffects: e.extraEffects } : {}), ...(e.uses && !v.uses ? { uses: e.uses } : {}) } : v];
  }));
}
