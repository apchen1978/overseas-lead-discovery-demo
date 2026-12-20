# Overseas Lead Discovery

A static demo for deciding which overseas prospects to approach first: enter a
target market and a short list of candidate companies, answer a few plain
questions, and get a one-page brief.

- Compare two existing leads first. The optional guide opens from the method note or with `?guide=1`.
- In Chinese, the cards show the level words in Chinese (高／查不到／低 and so on); the data keeps the English codes. The cards no longer offer a JSON export: `cdd-intake-proposal.js` and its test stay as the hand-off format, but visitors are not shown it
- Plain HTML/CSS/JavaScript, no external calls
- Demo data only; `node *.test.mjs` files hold the checks
- Open `index.html` in a browser, or serve the folder with any static server

## Static asset versions

After editing local JS or CSS, run `node asset-versions.test.mjs --write` and commit the updated HTML alongside the changes. Run `node --test asset-versions.test.mjs` to detect stale content versions. GitHub Pages serves the checked-in HTML directly. The import maps cover the current static relative imports, with LF-normalized hashes. Existing cached HTML can remain until its own expiry.
