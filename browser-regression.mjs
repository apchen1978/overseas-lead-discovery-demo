// Page-level regression for the Lead Discovery demo, in a real Chrome (see browser-check-lib.mjs).
//   node browser-regression.mjs                      run the checks
//   node browser-regression.mjs --update-baseline    record today's page text as the new baseline
//
// What it covers: Chinese and English, 1280px and 390px; the sample list, the "your list" mode
// (fill the synthetic example, pick a market, see the market checks) and the gap walk-through; no
// script errors; no sideways scrolling; the wording that says the page does not search the web;
// and, at 1280px, a fingerprint of the rendered text of each of the three modes against
// golden/page-text-baseline.json.
// What it does NOT cover: Safari, real phones, keyboard/screen-reader use, visual design, or that
// the tiers are right for any real buyer.
//
// The fingerprint is of the RENDERED text (it follows CSS visibility and text-transform, not pixel
// layout). The baseline records what the pages said TODAY after they were checked by hand: it
// detects change, it does not prove the text is right. Update it only on purpose.
// Chrome runs with outside traffic cut off; only this folder is served, on 127.0.0.1.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { startStaticServer, launchPage, TEXT_HASH, NO_HORIZONTAL_SCROLL } from "./browser-check-lib.mjs";

const BASELINE = new URL("./golden/page-text-baseline.json", import.meta.url);
const update = process.argv.includes("--update-baseline");
const baseline = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, "utf8")) : {};
const MODES = ["sample", "own", "gap"];
const next = Object.fromEntries(MODES.map((m) => [m, {}]));

let checks = 0;
const failures = [];
const check = (ok, message) => { checks += 1; if (!ok) failures.push(message); };

let server;
let page;
try {
  server = await startStaticServer(fileURLToPath(new URL(".", import.meta.url)));
  page = await launchPage();
  for (const lang of ["zh", "en"]) {
    for (const width of [1280, 390]) {
      const tag = `${lang}@${width}`;
      await page.viewport(width);
      page.resetProblems();
      await page.goto(`${server.url}/index.html?lang=${lang}`);
      check(await page.eval(`!document.querySelector("dialog[open]") && document.querySelector("[data-lead]").getBoundingClientRect().top >= 0 && document.querySelector("[data-lead]").getBoundingClientRect().bottom <= innerHeight`), `${tag}: the first pick is visible without a guide`);
      const exercise = await page.eval(`(() => {
        const panel = document.getElementById("first-contact");
        const rows = document.querySelectorAll("#groups article").length;
        const choices = [...panel.querySelectorAll("[data-lead]")];
        return choices.length === 2 && choices.every(button => {
          button.click();
          const reply = document.getElementById("pick-result").innerText;
          document.getElementById("pick-reset").click();
          return reply.includes("R4") && reply.includes("R5") && /第三方|third-party/.test(reply)
            && !document.getElementById("pick-result").textContent
            && rows === document.querySelectorAll("#groups article").length;
        });
      })()`);
      check(exercise, `${tag}: both choices reveal evidence and reset without filtering the list`);

      // A fragment-only navigation would keep the previous viewport’s filters and mode.
      await page.goto("about:blank");
      await page.goto(`${server.url}/index.html?lang=${lang}#mode-sample`);

      // sample list
      const text = await page.eval("document.body.innerText");
      check(text.includes("Norcliff Flooring Group") && text.includes("Pelham Interior Trading"), `${tag}: sample list shows the first and last synthetic records`);
      check(lang === "zh" ? text.includes("不會上網搜尋") : text.includes("does not search the web"), `${tag}: sample intro says the page does not search the web`);
      check(await page.eval(NO_HORIZONTAL_SCROLL), `${tag}: sample view has no sideways scrolling`);
      if (width === 1280) next.sample[lang] = await page.eval(TEXT_HASH);

      const directory = await page.eval('document.querySelector("#card-R5").innerText');
      check(lang === "zh" ? directory.includes("來源地待核實") && directory.includes("誰能核准採購") :
        directory.includes("origin unverified") && directory.includes("who can approve purchases"),
        `${tag}: contact route, purchase authority and sourcing evidence stay distinct`);

      // The portfolio promises a shortlist. The existing sample action must go straight to its evidence.
      const entry = await page.eval(`(() => {
        const button = document.getElementById("mode-sample");
        const rect = button.getBoundingClientRect();
        const visible = rect.top >= 0 && rect.bottom <= innerHeight;
        const count = document.querySelectorAll("#groups .card.tier-ENGAGE_FIRST").length;
        const title = button.querySelector(".mode-name").textContent;
        const total = document.querySelectorAll("#groups article").length;
        const named = title.includes(String(count)) && title.includes(String(total));
        button.click();
        const cards = [...document.querySelectorAll("#groups article")];
        return { visible, named, focused: document.activeElement === document.querySelector("#groups h2"),
          matches: cards.length === count && count > 0 && cards.every(card =>
            card.classList.contains("tier-ENGAGE_FIRST") && card.querySelector(".evidence-toggle")) };
      })()`);
      check(entry.visible && entry.named, `${tag}: first screen names the priority group and its size`);
      check(entry.focused && entry.matches, `${tag}: sample opens the priority buyers and focuses their evidence group`);

      // your list
      await page.eval(`document.getElementById('mode-own').click()`);
      check(await page.waitFor(`document.getElementById('own-sample')?.offsetParent !== null`), `${tag}: your-list mode opens`);
      await page.eval(`document.getElementById('own-sample').click()`);
      await page.settle();
      await page.eval(`(() => { const s = document.getElementById('own-country'); s.value = 'GB'; s.dispatchEvent(new Event('change', { bubbles: true })); })()`);
      await page.settle();
      const own = await page.eval("document.body.innerText");
      check(!own.includes("產產品類別別"), `${tag}: product heading is not duplicated`);
      check(/CE/.test(own) && /REACH/.test(own), `${tag}: your-list mode shows the market checks for the chosen market`);
      check(lang === "zh" ? /先查證|優先接觸/.test(own) : /verify first|engage first/i.test(own), `${tag}: your-list mode shows tiers`);
      check(await page.eval(NO_HORIZONTAL_SCROLL), `${tag}: your-list mode has no sideways scrolling`);
      if (width === 1280) next.own[lang] = await page.eval(TEXT_HASH);

      // gap walk-through
      await page.eval(`document.getElementById('mode-gap').click()`);
      await page.settle();
      const gap = await page.eval("document.body.innerText");
      check(gap.length > 300, `${tag}: gap walk-through renders`);
      check(await page.eval(NO_HORIZONTAL_SCROLL), `${tag}: gap walk-through has no sideways scrolling`);
      if (width === 1280) next.gap[lang] = await page.eval(TEXT_HASH);

      check(page.problems.length === 0, `${tag}: no script errors${page.problems.length ? ` (${page.problems.join(" | ")})` : ""}`);
    }
  }
} finally {
  await page?.close(); // also runs when the server or the browser failed to start
  server?.close();
}

if (update) {
  writeFileSync(BASELINE, JSON.stringify(next, null, 2) + "\n");
  console.log(`baseline written: ${JSON.stringify(next)}`);
} else {
  for (const mode of MODES) for (const lang of ["zh", "en"]) {
    const was = baseline[mode]?.[lang];
    const now = next[mode][lang];
    check(was && was.hash === now.hash && was.len === now.len,
      `${mode}/${lang}@1280: rendered text matches the baseline (now ${JSON.stringify(now)}, recorded ${JSON.stringify(was)}); if the change is intended, run with --update-baseline`);
  }
}

if (failures.length) {
  console.error(`Lead Discovery browser regression: ${checks - failures.length}/${checks} passed`);
  failures.forEach((f) => console.error(`  FAIL ${f}`));
  process.exit(1);
}
console.log(`Lead Discovery browser regression: ${checks}/${checks} PASS (zh/en x 1280/390: sample, your list, gap walk-through)`);
