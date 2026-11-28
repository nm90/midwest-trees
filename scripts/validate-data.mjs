// Sanity-checks js/data.js. Run with: node scripts/validate-data.mjs
import { SPECIES, CATEGORIES, HABITATS, USES } from "../js/data.js";

const errors = [];
const ids = new Set();
const sci = new Set();

for (const [i, s] of SPECIES.entries()) {
  const where = `#${i} (${s.id || "no id"})`;
  for (const f of ["id", "common", "sci", "family", "cat", "origin", "idTips"]) {
    if (typeof s[f] !== "string" || !s[f].trim()) errors.push(`${where}: missing "${f}"`);
  }
  if (!/^[a-z0-9-]+$/.test(s.id || "")) errors.push(`${where}: id must be a lowercase slug`);
  if (ids.has(s.id)) errors.push(`${where}: duplicate id`);
  ids.add(s.id);
  if (sci.has(s.sci)) errors.push(`${where}: duplicate scientific name ${s.sci}`);
  sci.add(s.sci);
  if (!/^[A-Z][a-z]+ [a-z-]+$/.test(s.sci || "")) errors.push(`${where}: unexpected scientific name format "${s.sci}"`);
  if (!CATEGORIES[s.cat]) errors.push(`${where}: unknown category "${s.cat}"`);
  if (!["native", "introduced"].includes(s.origin)) errors.push(`${where}: origin must be native|introduced`);
  if (!Array.isArray(s.aka)) errors.push(`${where}: aka must be an array`);
  if (!Array.isArray(s.habitats) || !s.habitats.length) errors.push(`${where}: needs at least one habitat`);
  for (const h of s.habitats || []) if (!HABITATS[h]) errors.push(`${where}: unknown habitat "${h}"`);
  if (!Array.isArray(s.facts) || !s.facts.length) errors.push(`${where}: needs at least one fact`);
  if (!s.uses || typeof s.uses !== "object") errors.push(`${where}: missing "uses"`);
  else {
    for (const [k, v] of Object.entries(s.uses)) {
      if (!USES[k]) errors.push(`${where}: unknown use "${k}"`);
      if (!Array.isArray(v) || !v.length || v.some((x) => typeof x !== "string" || !x.trim()))
        errors.push(`${where}: uses.${k} must be a non-empty array of strings`);
    }
    if (!Object.keys(s.uses).length) errors.push(`${where}: needs at least one kind of use`);
  }
  if ("caution" in s && (typeof s.caution !== "string" || !s.caution.trim())) errors.push(`${where}: caution must be a non-empty string`);
}

for (const key of Object.keys(CATEGORIES)) {
  const n = SPECIES.filter((s) => s.cat === key).length;
  if (n < 4) errors.push(`category "${key}" has ${n} species; quizzes need at least 4 for good distractors`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) in species data:\n  ` + errors.join("\n  "));
  process.exit(1);
}
const useCounts = Object.keys(USES).map((k) => `${SPECIES.filter((s) => s.uses?.[k]).length} ${k}`).join(", ");
console.log(`✓ ${SPECIES.length} species across ${Object.keys(CATEGORIES).length} categories look good (uses: ${useCounts}).`);
