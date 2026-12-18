// The first-visit guide: both languages say the same things, every tier is explained, and the
// numbers it quotes come from the live summary, so they cannot drift from the page.
import { records } from "./records.js";
import { summarize, TIERS } from "./qualification.js";
import { GUIDE_COPY } from "./guide-copy.js";

let pass = 0;
const fails = [];
const check = (ok, name) => (ok ? pass++ : fails.push(name));
const fill = (text, values) => Object.entries(values).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, String(v)), text);

const s = summarize(records);
const counts = { engage: s.counts.ENGAGE_FIRST, verify: s.counts.VERIFY_FIRST, hold: s.counts.HOLD, exclude: s.counts.EXCLUDE, total: s.total };
const keys = Object.keys(GUIDE_COPY.zh).sort().join();
check(Object.keys(GUIDE_COPY.en).sort().join() === keys, "zh and en carry the same fields");

for (const lang of ["zh", "en"]) {
  const g = GUIDE_COPY[lang];
  check(g.steps.length === 4, `${lang}: four reading steps`);
  check(g.tiers.map((t) => t.tier).join() === TIERS.join(), `${lang}: explains every tier, in the page's order`);
  check(g.answer.includes("{total}"), `${lang}: the one-line answer takes the live total`);
  const first = fill(g.steps[0], counts);
  check(["engage", "verify", "hold", "exclude"].every((k) => g.steps[0].includes(`{${k}}`)), `${lang}: step 1 quotes all four live counts`);
  check(!/\{\w+\}/.test(first) && !/\{\w+\}/.test(fill(g.answer, counts)), `${lang}: no placeholder is left unfilled`);
  check(/HIGH/.test(g.badges) && /UNKNOWN/.test(g.badges), `${lang}: explains the English badge values`);
  check(lang === "zh" ? /不會上網搜尋/.test(g.demo) : /does not search the web/.test(g.demo), `${lang}: says the page does not search the web`);
  check(g.open.length <= 40, `${lang}: the reopen button stays short`);
}
const zhFirst = fill(GUIDE_COPY.zh.steps[0], counts);
check(zhFirst.includes("4 家先開發") && zhFirst.includes("2 家排除"), "zh step 1 matches today's 4 / 4 / 2 / 2");

if (fails.length) { console.error("Guide test FAIL:\n- " + fails.join("\n- ")); process.exit(1); }
console.log(`Guide test: ${pass}/${pass} PASS`);
