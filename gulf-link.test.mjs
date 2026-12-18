// The Gulf linking case stays outside the research sample and keeps the tier the page shows.
import { records } from "./records.js";
import { qualify } from "./qualification.js";
import { GULF_LINK_CASE } from "./gulf-link-case.js";
import { GULF_LINK_COPY } from "./gulf-link-copy.js";

let pass = 0;
const fails = [];
const check = (ok, name) => (ok ? pass++ : fails.push(name));

const q = qualify(GULF_LINK_CASE);
check(q.tier === "VERIFY_FIRST" && q.reasons.join() === "ORIGIN_UNKNOWN", "tier is verify-first because Asia sourcing is unknown");
check(!records.some((r) => r.id === GULF_LINK_CASE.id || r.name === GULF_LINK_CASE.name), "not one of the 12 examples");
check(records.length === 12, "the 12 examples are unchanged");
check(GULF_LINK_CASE.basis === "LINKED_DEMO_CASE", "labelled as a linking demo case");
check(GULF_LINK_CASE.linkedOpportunity === "OPP-2026-008" && GULF_LINK_CASE.linkedProfitCase === "gulf-001", "points at the decision desk sample and profit case");
const p = GULF_LINK_CASE.planning;
check(p.quantityMetres === 12000 && p.priceUsdPerMetre === 12 && p.incoterm === "CIF", "planning basis matches the shared Gulf baseline");
for (const lang of ["zh", "en"]) {
  const c = GULF_LINK_COPY[lang];
  check(GULF_LINK_CASE.openQuestionKeys.every((k) => typeof c.open[k] === "string" && c.open[k].length > 0), `${lang}: every open question has wording`);
  check(c.label.includes("44 → 20 → 12"), `${lang}: label says it is outside the research sample`);
  check(c.read.includes("{tier}"), `${lang}: the verdict line takes the live tier`);
  check(c.steps.length === 3 && c.steps.filter((s) => s.link).length === 2, `${lang}: three steps, two links`);
}

if (fails.length) { console.error("Gulf link test FAIL:\n- " + fails.join("\n- ")); process.exit(1); }
console.log(`Gulf link test: ${pass}/${pass} PASS`);
