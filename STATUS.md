# STATUS: portfolio site (imranabdullah.me)

The one living state file for this site. Part A is the current state; rewrite it in place when something changes. Part B is the session log, with the newest entry on top. Anything not verified is marked as owner-reported or unverified.

---

## PART A: Current state

### 1. Goal

Muhammad's personal portfolio, a static site served by GitHub Pages from the `gh-pages` branch of Muhammad7839/portfolio at https://imranabdullah.me. The aim is the smoothest, most polished version of the existing space design, with every fact matching the owner's LinkedIn and approved wording.

### 2. Done (artifacts and commits)

| Work | Commits |
|---|---|
| Earlier smoothness and polish rounds (GPU-only hover motion, nav pill, cursor glow, mobile link widths, asset bumps). The exact commit set for each round wasn't re-verified. | a3864f8, 320a7d1, 28a9ee1, 0316852, 4ccbcfd, bcbbf25 and earlier |
| Skills layout fix: each Skills card sizes to its own chips | 92bc8fc, 66d45a3 |
| AURA Forge card: Role, Built and Verified rows | 63bd69a |
| Background and graphics: horizon rim, vignette, grain, inner header mark, divider constellation nodes, static orbit rings on the Home portrait | 7685e3a, ad61d94, 0226b99, 196fa4e |
| Content additions: CodePath Tech Fellow on Home, AURA Built row, CodeSensei and the SolarShare Hult line on Projects, LaunchCode and new credentials on Education, Hult and McKinsey Forward on About, CodePath end date Nov 2026 on Experience | 847bc80, 551e2d2, df34391, 98596e2, d702946 |
| Navigation round 1: seeded sky carried across pages, one transition choreography, sky rendered before reveal | 21828eb, 6694920, f16be1d, 4e3f741 |
| Navigation round 2: prerender-safe sky and GitHub panel, hover prerender through speculation rules, sky scripts run before the first captured frame | 81462e6, 5b8d1c5, 011d461, 07794e9 |
| Fix batch: dead demo links removed (Planora, FinTrack, CS Survival Quiz, Formula24), FitGPT Visit link and relaunching-soon note removed, Experience SolarShare duplicate removed, Education CodePath entry corrected, TuneTrail star opens More projects | a0353f6, 3659fcc, 569e0eb, 271c03b |
| Dead weight removed: assets/sass, images/bg.jpg, images/overlay.png, 482,670 bytes in total. These deletions landed inside a0353f6, whose message doesn't mention them. | a0353f6 |
| Projects SolarShare card: doubled ranking sentence removed; the Hult fact stays once | b8b257b |
| Education Internet Society card: six credential names added | c9f50ba |

### 3. In progress or not done, with blocker

| Item | Blocker |
|---|---|
| GitHub and Postman certification cards on Education show only the issuer and date | Waiting for the owner to supply the exact credential names |
| HTTPS certificate for imranabdullah.me | Owner reports it's on GitHub's side. From the cloud container, a fetch failed with a certificate name mismatch. Not bypassed, not resolved. |
| assets/resume.pdf is stale | Owner-reported. Last changed in 64324a3 on 2026-11-22. Needs a new PDF from the owner. |
| Live Mac click-through after navigation round 2 and the fix batch | The owner runs this in Chrome. Results not recorded here yet. |

### 4. Single exact next step

Get the exact GitHub and Postman credential names from the owner, then add them to those two Education cards in the same list style as the Internet Society card.

### 5. Decisions (don't re-litigate)

- No GPA anywhere on the site.
- LinkedIn is the source of truth for facts and credential names.
- The TuneTrail card in More projects keeps its name and wording and has no repo or demo link. The Spotify music app it describes is separate from the TuneTrail maze-game repo, and its code is private.
- FitGPT is complete and retired. Keep its description; no Visit link and no relaunch wording.
- The page-content view transition (contentArrive) stays. Folding the content into the root snapshot was tested in round 2 and gave no clear gain.
- Commits go straight to `gh-pages` (authorized) and to `claude/nice-mayer-6s2nde`. No pull requests unless asked.

### 6. Rejected (don't revive)

- The dead AURA Forge video Q6kP9z-9zUQ. The working demo is WxEXCWC75vs.
- The private demo videos for Planora, FinTrack, CS Survival Quiz and Formula24.
- The string-form speculation rule `"/*\\?*"`. Chrome drops the whole rule with it. Use the object form `{ "pathname": "/*", "search": "" }`.
- `blocking="render"` on a deferred sky script. It doesn't wait for the script to run.

### 7. Constraints

- No wording or fact changes without owner approval.
- CLS 0, reduced motion respected (no sky, no transition names), no layout-property animation, idle cost 0.
- After any asset change, run `npm run bump`, then `npm test` before committing.
- Never disable TLS verification, never unset HTTPS_PROXY, and don't retry policy denials (403/407).
- Don't touch the Muhammad7839/Muhammad7839 profile repo.

### 8. Facts a newcomer would guess wrong

- The live branch is `gh-pages`. Pages runs from it, not from main.
- There is no `.nojekyll` file, so Markdown files at the root without front matter, such as README.md, are published as-is at the site URL. STATUS.md is the exception: `_config.yml` excludes it, so it stays in the repo but is not published.
- Headless Chrome here draws WebGL in software, so frame gaps of about 55 to 85ms are a floor of the test environment, not of the site.
- Chrome won't prerender while any DevTools or automation session is attached. To check prerender, use plain Chrome with no CDP attached.
- More projects is a `<details>` element. Its cards stay unlaid out until it opens, which is why the star map has to open it before scrolling.
- `scripts/check-site-shell.js` asserts at least 4 project link buttons on Projects. It was lowered from 8 when the dead links were removed.

### 9. Open questions (owner and default)

| Question | Owner | Default until answered |
|---|---|---|
| Exact GitHub and Postman credential names | Muhammad | Cards stay issuer and date only |
| When the HTTPS certificate will be fixed on GitHub's side | Muhammad | No change to the site |
| New resume PDF | Muhammad | Current assets/resume.pdf stays |
| Should the two older CodePath lines on Education go, now that the entry is the Tech Fellow record? | Muhammad | Keep them |
| Should STATUS.md be kept off the public site? | Muhammad | Resolved 2026-12-12: owner decided to hide it from the site and keep it in the repo. Done with an `exclude` entry in `_config.yml`. |

### 10. Working agreements

- Reports start with "Muhammad", in plain natural language, with tables allowed in reports.
- Delta briefs only. One measurement suite per fix, one verification pass, short structured reports.
- Stop and report when an item can't be done as specified. Never invent a credential name or fact.
- Every commit ends with the session's Co-Authored-By and Claude-Session lines.

### 11. Artifacts index

| Artifact | Status |
|---|---|
| `gh-pages` branch, Muhammad7839/portfolio | Canonical, live |
| `claude/nice-mayer-6s2nde` | Working mirror of gh-pages |
| STATUS.md | Canonical state file |
| assets/resume.pdf | Canonical but stale (owner-reported) |
| assets/sass, images/bg.jpg, images/overlay.png | Deleted, superseded |

### 12. Verification state (as of c9f50ba, 2026-12-12)

- `npm test`: passes (8 pages + 404).
- GitHub Pages build, report-build-status and deploy: success on c9f50ba.
- CLS 0 and reduced motion checked on Home, About, Experience, Projects and Skills in round 2.
- TuneTrail star: browser-checked. More projects opens and the card lands centered.
- Live site fetch from the cloud container: failed on a certificate name mismatch, so it wasn't verified from there.
- Live Mac click-through: owner to run. Result not recorded.

### 13. Verbatim annex

Security rule, verbatim from the owner:
> Never disable TLS verification, never unset HTTPS_PROXY, and do not retry policy denials (403/407).

TuneTrail decision, verbatim from the owner:
> the Spotify music app described on the portfolio's TuneTrail card is a separate project from the TuneTrail maze-game repo; its code is private / only on his Mac, and the card STAYS as it is (name and wording unchanged) but WITHOUT any repo link.

Token rules, verbatim from the owner:
> measurement runs capped — one suite per fix, no repeated A/B isolations unless the first is inconclusive — one independent verification pass, and a short structured report.

---

## PART B: Session log (newest on top)

### 2026-12-12 (later)

- Agent: Claude Code, cloud session. Model: not written here, because this environment doesn't allow model identifiers in pushed files. Effort: mid tier, as the owner set.
- What changed: STATUS.md is excluded from the published site through a new `_config.yml` (606b00d), and the open-question row records the decision. Section 8 now notes the exclusion.
- Test state: `npm test` passes, and the Pages build passed on 606b00d. Whether imranabdullah.me/STATUS.md returns 404 isn't verified from the cloud container; the owner checks it in a browser.
- What was NOT changed: everything outside STATUS.md and `_config.yml`.
- Resume point: section 4, the GitHub and Postman credential names.

### 2026-12-12

- Agent: Claude Code, cloud session. Model: not written here, because this environment doesn't allow model identifiers in pushed files. Effort: mid tier, as the owner set.
- What changed: navigation round 2 (81462e6 to 07794e9), the fix batch (a0353f6 to 271c03b), dead-weight removal of 482,670 bytes, the SolarShare card fix (b8b257b), the Internet Society names (c9f50ba), and this file.
- Test state: `npm test` passes. The Pages build passed on c9f50ba.
- What was NOT changed: the GitHub and Postman cards, the TuneTrail card (it never had a link), the resume PDF, and the AURA Forge and Contact email (both already correct). No commit history was rewritten.
- Resume point: section 4, the GitHub and Postman credential names.
