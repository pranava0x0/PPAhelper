# Issues — PPA Helper

Living audit trail. Each: date · area · description · root cause (**content bug** / **code bug** / **test bug**) · status.

## 2026-12-25 — New buyer entry review

- **Native print dialog unavailable to the browser check.** *(verification limitation — Open)* Expected to inspect the worksheet's print preview after clicking Print brief. The in-app browser timed out on the click and subsequent script evaluation, while its accessibility snapshot still showed the page; app discovery also timed out. The native dialog was not exposed through the available automation surface, so its rendering and pagination could not be inspected. Next time verify native preview in a browser with accessible print controls; retain the native tests for exact print text and cleanup, and do not describe those as a visual print test.

- **Learn says electricity cannot be stored.** *(content bug — Fixed)* Expected the beginner primer to agree with the app's storage lessons. The live Newcomer view instead showed “It can't be stored — so supply must match demand every second,” followed by “almost no large-scale storage.” The prose conflated real-time balancing with an inability to store energy. Replaced the claim with generation/demand/storage balancing and power, duration, recharge and loss limits, citing the [EIA storage explainer](https://www.eia.gov/energyexplained/electricity/energy-storage-for-electricity-generation.php). Next time reconcile introductory simplifications against the later tools. Fix: `index.html`, commit titled “Correct the beginner explanation of energy storage.”

## 2026-11-07 — Case and tool follow-up

- **Paint metrics sampled before delivery.** *(test bug — Fixed, review round two)* Expected the cold-load report to contain FCP and observed LCP. One run reached the fixed 100 ms wait before paint observers delivered, yielding missing FCP and a zero LCP. Wait for both observations before collecting timings. Next time, fail a missing metric instead of interpreting an unobserved paint as a fast paint.

- **Draft placeholder contrast below 4.5:1.** *(UI bug — Fixed, review round two)* Expected placeholder examples to remain legible on the field surface. The browser's default placeholder gray measured 4.07:1 in light mode. Set the existing muted-text token and explicit opacity; verify the pseudo-element color as well as the entered-text color in both themes next time.

- **Draft fields missed the shared input styling.** *(UI bug — Fixed, review round one)* Expected text inputs and selects to match the number controls and provide 44 px targets. The shared rule covered only number inputs, leaving text fields and selects at browser-default sizes. Scoped the existing colors, padding and 44 px minimum to all draft fields. The browser runner now checks every field's actual dimensions at all three widths.

- **Undisclosed contract terms inferred from project purpose.** *(content bug — Fixed)* Expected case analysis to distinguish published terms from diligence questions. The Crane case inferred no financial settlement mechanism and Fervo's option was described as replacing basis exposure; neither followed from the announcements. Removed those inferences. Next time, check settlement point and risk allocation independently of technology, term and expansion rights.
- **Uncited simulator benchmarks and storage guarantees.** *(content bug — Fixed)* Expected illustrative controls to describe their assumptions. Market-price and basis ranges had no dated supporting source, and the storage paragraph presented a general availability percentage as a guarantee. Removed the ranges and stated the model assumptions and contract-specific performance limits. Next time, require a dated source for a market benchmark and an actual contract for a guarantee.

## 2026-10-22 — October pass: twelve-chair content review + geometry audit

Static persona review (nine expert chairs, three newcomer chairs) over index.html, the JSON data, the quiz banks and the draft generator, with every flagged line re-read before it went on this list. Fixes ship in PR for branch `claude/oct-2026-pass`; see `docs/oct-2026-pass-spec.md` § 2c for the full list.

### Fixed in this pass

- **2026-10-22 · Drafting · Risk-allocation table had the developer and buyer asks crossed in two rows.** *(content bug — Fixed)*
  The Basis row put "hub settlement, developer absorbs the node-to-hub gap" in the developer's column (that is the buyer's ask and the market norm, not what a developer wants — a developer wants node settlement or a basis collar); the Credit-support row put "one-way, only the developer posts" in the developer's column (the buyer's ask). The site's own Sunridge narrative says the buyer prefers hub. Columns rewritten; a drafting-bank question now tests hub-vs-node preference.
- **2026-10-22 · Learn · Sunridge settlement table had solar volumes inverted.** *(content bug — Fixed)*
  A 100 MW Texas solar project was shown producing 15,000 MWh in January and 10,000 MWh in July. Volumes reset to 12,000 / 24,000 / 22,000 MWh and every settlement cell recomputed under the `(LMP − strike) × MWh` convention; the August basis-wipe lesson is unchanged.
- **2026-10-22 · Learn + draft generator · "PJM Western Hub (AEP-Dayton)" fused two different hubs.** *(content bug — Fixed)* Now "PJM Western Hub".
- **2026-10-22 · Drafting · Utility contract types mis-described two of four structures.** *(content bug — Fixed)*
  Standard offer was "maximum spot price exposure" (wrong for a regulated tariff); sleeved PPA said "the utility absorbs the price-fluctuation risk" (sleeving is a fee-based pass-through; the buyer keeps price and shape exposure). "ESA" meant a competitive-supplier contract in Drafting and a utility large-load agreement in Data centers; defined once with both variants.
- **2026-10-22 · Learn + Simulator · "Most 2024–2026 VPPAs are discount-to-market" plus a workaround that cannot reproduce it.** *(content bug — Fixed)*
  The claim contradicted the pricing-structures table, and "set the strike to your floor" cannot imitate a floor-plus-discount payoff, whose buyer upside is capped at the spread. Claim softened to "one common structure"; workaround removed.
- **2026-10-22 · Learn, Drafting, Project finance, draft generator · Tax-credit content treated the 2025 law as hypothetical.** *(stale — Fixed)*
  "If Congress reduces ITC/PTC" was written before the July 2025 phase-out of wind and solar credits (begin construction by Jul 4, 2026 or in service by end-2027), the foreign-entity limits, and the Jun 6, 2026 vacatur of Notice 2025-42. Rewritten as the current regime with dates; coverage row updated.
- **2026-10-22 · Data centers · CoreWeave × Core Scientific shown as a completed acquisition.** *(stale — Fixed)* Stockholders voted it down Oct 30, 2025; row now marked terminated (it still teaches that vertical integration can fail on price).
- **2026-10-22 · Draft generator · Grid curtailment listed under Force Majeure; renewable-only REC language generated for nuclear.** *(code bug — Fixed)*
  Contradicted the Sunridge lesson (the seller carries grid curtailment unless deemed generation is elected). Curtailment section added, FM list trimmed, REC / WREGIS / "qualified renewable facility" clauses branch by technology.

- **2026-10-22 · Asset caching · Merging two same-day branches under one `?v=` string served a pre-merge app.js.** *(process — Fixed)*
  Both builds set `?v=20261022a`; the content build opened the page on the shared preview port before the UX branch was merged, so the pane cached the old `app.js` and every lazy-loaded tab rendered blank with no console error. Bumped to `20261022b`. A merge of two editing passes is itself a pass.

### Logged, deferred

- Learn Stage 3 sends the learner to the simulator before the mechanic is taught (one line; harmless, kept).
- "ERCOT North Hub averaged ~$45/MWh in 2024" softened to a range pending a citation.
- Structural items (careers tab, one transaction map, vocabulary table) in `backlog.md`.

### UX measurements that drove Part 1 of the spec (main @ 4f91afb, 375×812)

Sticky masthead 141 px; tab bar 1,143 px wide in a 375 px viewport with six tabs hidden and no affordance; simulator KPI result 1,155 px below the inputs; 54 interactive targets under 44 px in Learn; `backdrop-filter: blur(8px)` on the sticky masthead re-blurring every scroll frame; all three data-center JSON files and all ten scripts fetched on first paint of Learn.

## 2026-09-26 — learning-path and visual-language pass

### Fixed

- **2026-09-26 · JavaScript · A mechanical class rename also changed two local variable names into invalid hyphenated identifiers.** *(code bug — Fixed)*
  The static content tests passed because they read `app.js` as text; the first live browser run caught the syntax error and non-working navigation. The variables now use valid descriptive names, and `ui.test.js` compiles the browser scripts with Node's VM so the same failure cannot pass again. *Fix: `assets/js/app.js`, `test/ui.test.js`.*
- **2026-09-26 · Captions · Plain captions rendered with a false “Source:” prefix.** *(code bug — Fixed)*
  The shared source class had been reused for list notes, empty states, and section introductions. Those lines now use a neutral caption class; real citations retain the source label. *Fix: `index.html`, `assets/js/app.js`, `assets/js/content.js`, `assets/css/styles.css`.*

## 2026-08-09 — energy-expert review of the energy-leads branch

Directional sweep over the 17 commits of `jam/energy-leads-ppa-opportunities-08a96d` (technology → contract map, tolling deep-dive, large-load section, playbook, stack builder, case studies, VPP examples), reconciled against settle-core's convention, the risk-allocation matrix, and draft.js.

### Fixed

- **2026-08-09 · Data centers · Technology → contract map put basis risk on the buyer.** *(content bug — Fixed)*
  Row 1 ("Solar / wind, offsite") listed the buyer's residual risks as "Shape, volume, basis." The site's own risk-allocation matrix and draft.js §2.3 teach the opposite for the hub-settled norm: the **developer absorbs the node-to-hub gap**; the buyer's as-generated exposures are shape and volume. Cell now reads "Shape and volume (as-generated) — basis goes to the seller when hub-settled." Grep of the branch found no other instance of the flip. *Fix: index.html tech-contracts table; `?v=` bumped to 20260809a.*

### Checked clean

- Tolling fuel-risk direction (buyer holds the spark spread) consistent across the deep-dive, glossary, and quiz bank; storage-toll market risk on the buyer; negative-price §3.4 in draft.js still states the corrected buyer-pays direction; playbook arithmetic (24 GWh/day, $50k/MW × 1 GW, 474.7 GW vs 91,308 MW peak ≈ 5×) verified; case-study facts trace to their cited FERC/PUCO/LPSC/company documents; stack-builder claims match stack-core's tested behavior (82% RTE, deficit-first dispatch).

### Fixed post-merge (Codex re-review of PR #8's fix commit)

- **2026-08-09 · A11y · `.scenario-btn` preset buttons were 38px, below the 44px touch minimum.** *(code bug — Fixed)*
  Codex flagged the new stack-builder presets inheriting the 38px `min-height`; the same class serves the simulator and project-finance preset rows, so all three were under the repo's 44px rule (same class of miss as the 2026-07-12 back-to-top FAB). Raised `.scenario-btn` to `min-height: 44px` globally — computed style and all three preset rows verified at 44px. *Fix: assets/css/styles.css; `?v=` bumped to 20260809c. PR follow-up to the merged #8.*

## 2026-08-08 — data fetches served stale JSON

- **2026-08-08 · Caching · `data/*.json` fetches carried no version string.** *(code bug — Fixed)*
  Script tags were cache-busted with `?v=`, but the four JSON fetches (glossary, examples,
  datacenter, perspectives) were not — so a deploy that changed data could serve fresh JS
  against stale JSON. Surfaced live: newly added `caseStudies` rendered as nothing because
  the browser replayed the cached pre-edit `datacenter.json` (confirmed by fetching the same
  URL with `cache: "no-store"`). *Fix:* `dataUrl()` helper in `app.js` + `content.js` reads the
  `?v=` off its own `document.currentScript.src` and appends it to every data fetch — single
  source of truth stays the HTML. *Regression guard:* ui.test.js now fails on any unversioned
  `fetch("data/…")`.

## 2026-07-12 — masthead/scroll + Pass C review pass

Energy-expert + code review of the mode-consistency and masthead/scroll UX work.

**Energy outcome: no domain findings.** These branches touch UI chrome only (nav numbering,
level stubs, count lines, masthead layout, back-to-top) — no settlement/PPA content changed.
Ran the directional sweep (per the ppa-expert-review skill): every who-pays-whom claim still
reconciles with the settle-core convention; the five negative-price fixes from the PR #5 pass
hold and remain internally consistent. Nothing to fix on the domain side.

### Fixed (a11y nits from the code review)

- **2026-07-12 · A11y · Floating back-to-top FAB was below the 44px touch target.** *(code bug — Fixed)*
  `.to-top` measured 36px tall. It's a standalone floating action button (not a dense-toolbar
  control), so it should meet the 44px minimum. Added `min-height: 44px` + centering; now 44px.
  *Fix: assets/css/styles.css.*
- **2026-07-12 · A11y · "Resume →" chip read the bare arrow to screen readers.** *(code bug — Fixed)*
  The resume chip's only text was "Resume →", so a screen reader announced "Resume right-arrow".
  Added an explicit `aria-label` ("Resume the course — N of 7 stops done"). *Fix: assets/js/app.js.*

## 2026-07-12 — PR #5 energy-expert review pass

### Fixed

- **2026-07-12 · Settlement direction · Negative-price cash flow taught backwards in five places.** *(content bug — Fixed)*
  Every negative-price passage said the *generator* pays the buyer the strike plus the full negative price. Under the app's own convention — settlement = (LMP − strike), negative ⇒ **buyer pays generator** (settle-core.js, and the learn-bank below-strike question) — a deeply negative LMP makes the **buyer** pay the generator the strike plus the magnitude of the negative price. It's the **buyer's** exposure; the $0 floor caps the **buyer's** payment at the strike. The simulator convention line at index.html:1094 even contradicted itself in one sentence ("negative means the buyer pays the generator … the generator pays the buyer the strike plus the negative price"). The computation code and its tests were always correct; only the teaching copy was wrong. Root misconception dates to the 2026-06-22 negative-price feature (see that section's "No negative-price handling" entry, which is itself backwards). Fixed all five sites: quiz-banks.js simulator + drafting banks, draft.js §3.4, index.html:638 and :1094. Codex flagged one of the five (simulator bank); the expert pass found the other four. *Fix: assets/js/quiz-banks.js, assets/js/draft.js, index.html.*
- **2026-07-12 · Course flow · Draft PPA was a course stop with no checkpoint.** *(code bug — Fixed)*
  `ppadraft` sits in `COURSE` as stop 4/7 with prev/next footers and progress counts, but had no `data-quiz` container or bank, so it couldn't quiz-complete like every other non-Perspectives stop — progress silently fell back to manual marking, contradicting the PR's "every stop except Perspectives ends in a checkpoint" claim. Added a 3-question `ppadraft` bank (answerable from the stop's own page: the [IN BRACKETS] convention, the practice-template disclaimer, ISO→settlement-point auto-fill), wired `QUIZ_TO_VIEW`, and added the checkpoint container. flow.test.js's container↔bank sync guard now covers it. Codex flagged this. *Fix: assets/js/quiz-banks.js, assets/js/app.js, index.html.*
- **2026-07-12 · Asset caching · Review pass edited three JS files; bumped `?v=` per the same-day-stale-JS rule.** *(process — Done)*
  Bumped `?v=20260712b` → `?v=20260712c` so browsers don't serve the pre-review JS. Same lesson as the pass-A/B stale-JS bug below.

## 2026-07-12 — course-flow pass (A: spine/progress, B: checkpoints/palette)

### Fixed

- **2026-07-12 · Asset caching · Two same-day passes shipped different JS under one version string.** *(code bug — Fixed)*
  Pass A bumped every asset to `?v=20260712`; the browser cached those files during verification; Pass B then rewrote `app.js`/`quiz.js` under the same string, so the page silently ran stale JS (checkpoints rendered zero questions). Root cause: version string keyed to the working day, not to the shipped state. Bumped to `?v=20260712b` and logged the rule — bump once per shipped state. *Fix: index.html asset URLs (151d392); lesson in docs/agent-runs.md.*

### Open

- **2026-07-12 · Styling · `.src::before` prefixes non-source captions with "Source: ".** *(code bug — Open)*
  The rule is unconditional, but `class="src" style="border:none"` is reused for plain captions (Data centers deals intro, structures intro, glossary empty state), which all render a spurious "Source: " prefix. Fix: split into `.src` (real attributions) and a plain caption class. Tracked in backlog.md; spun off as a standalone task chip.
- **2026-07-12 · Level modes · Toggle changes the menu but content changes are invisible.** *(design gap — mostly Fixed 2026-07-12)*
  User-reported. Full audit + 8-item plan in backlog.md → "Newcomer ↔ Practitioner consistency plan". Pass C items 1–3 shipped (the three high-priority fixes): course numbers now unified across both levels; every hidden practitioner section leaves an in-place stub row at Newcomer that unlocks + scrolls to it; level-filtered lists (dc structures, Perspectives voices/resources, Drafting term sheets) show a live "Showing N of M" partial-state line. Remaining (items 4–7, medium/low): transient toggle-feedback status line, per-tab mode line, level labels on JSON-rendered voices/resources, chooser copy truthing.

## 2026-06-22 — "Commissioner Swett" expert review pass

Reviewed the whole tool as a demanding PPA approver/originator would. Findings and fixes below.

### Fixed

- **2026-06-22 · Foundations/Drafting · "VPPAs require retail access" is wrong.** *(content bug — Fixed)*
  The Physical/VPPA "when to use" cards and the "regulated-state constraint" card taught that a VPPA needs the *buyer* to be in a deregulated, retail-choice state. A VPPA is a purely financial hedge — the buyer keeps its existing retail supply and settles a swap against a wholesale hub — so it does **not** require retail access. What a VPPA needs is the **project** in an organized wholesale (ISO/RTO) market with a liquid LMP. Retail choice is what gates a **physical retail** deal. Also conflated ISO/RTO membership with retail deregulation (PJM/MISO span both). Rewrote both cards to the accurate framing. *Fix: index.html geography card + use-when lists.*

- **2026-06-22 · Drafting · Deal-lifecycle timeline self-contradiction.** *(content bug — Fixed)*
  Said a deal takes "3–5 years" total, then the bottleneck card said the interconnection queue alone can be "4–7 years." Reconciled to "3–7 years, longer when the queue binds," and noted stages overlap. *Fix: index.html lifecycle intro.*

- **2026-06-22 · Draft PPA generator · Generated contract contradicted the site's own teaching.** *(code bug — Fixed)*
  The Drafting tab lists "uncapped liabilities" as a deal-killer, but the generated VPPA had **no limitation-of-liability clause**. Added Article 13 (no consequential damages + liability cap), renumbered Miscellaneous to 14. *Fix: draft.js.*

- **2026-06-22 · Draft PPA generator · Termination payment direction was wrong.** *(code bug — Fixed)*
  Section 8.3 assumed the Termination Payment always flows *from* the defaulting party. A fixed-for-floating swap close-out is a mark-to-market that can be owed by **either** party depending on whether the remaining swap is in- or out-of-the-money. Reworded to two-way close-out. *Fix: draft.js 8.3.*

- **2026-06-22 · Draft PPA generator · No basis / settlement-point clause.** *(code bug — Fixed)*
  The tool teaches basis as the #1 risk, but the generated contract never stated that the seller bears node-to-hub basis. Added Section 2.3 (Settlement Point and Basis). *Fix: draft.js.*

- **2026-06-22 · Draft PPA generator · No negative-price handling.** *(code bug — Fixed)*
  Negative LMPs are routine in ERCOT/CAISO/SPP; without a floor the generator pays the strike plus the full negative price. Added optional Section 3.4 (Floating Price Floor at $0), a glossary term, a Drafting-tab note, and a simulator hint. *Fix: draft.js, glossary.json, index.html.* **[Correction 2026-07-12: the direction stated here is backwards — it is the *buyer* who pays the strike plus the negative price, and the floor caps the *buyer's* exposure. Fixed in the PR #5 review pass above.]**

- **2026-06-22 · Draft PPA generator · Worked settlement example showed no result.** *(code bug — Fixed)*
  Section 3.1 printed `(strike − $55) × 10,000` with no computed amount or direction. Now computes the signed result and states who pays whom when the strike is numeric. *Fix: draft.js.*

- **2026-06-22 · Draft PPA generator · Undefined defined-terms + buyer credit nuance.** *(code bug — Fixed)*
  Added "Business Day" and "Event of Default" definitions and a note that investment-grade buyers often post a parent guarantee instead of an LC. *Fix: draft.js.*

### Added (gaps, not bugs)

- **Pricing-structures explainer** in the Drafting tab — surfaces the verified WBCSD "who bears price risk" table (fixed / escalating / inflation-indexed / discount-to-market+floor / collar), which existed in the research but not the UI.
- **Self-check quiz** (6 questions, worked answers) in the Drafting tab — settlement direction, basis/developer-realized, risk allocation, structure choice, credit support, negative pricing.
- **ISO/RTO market comparison** in the Learn tab (Practitioner) — ERCOT / PJM / CAISO / MISO on capacity-vs-energy, nodal pricing & hubs, basis hedging, and FERC jurisdiction, plus SPP/ISO-NE/NYISO notes. Verified against FERC + each ISO (research-us-ppa.md Round 5); coverage page updated from needs-research to verified. New glossary terms: Capacity Market, Energy-Only Market, Congestion Revenue Right (CRR).
- **Draft operational clauses** — Metering & Settlement Data (§3.5), Taxes & Market Costs (§3.6), Seller Insurance (§7.3), Confidentiality (§14.8). Added as subsections in natural homes; no article renumber, so existing cross-references stay intact.

### Open (logged to backlog, not yet done)

- examples.json says "Floating = real-time LMP" as the default; many VPPAs settle day-ahead. Note both. *(low)*
- REC shortfall / replacement mechanics for the buyer's clean-energy claim. *(low)*
- ToD / hourly pricing and 24/7 CFE matching remain clause-level research gaps (already tracked).
- CRR/FTR mechanics worked example; SPP/SERC per-region depth. *(low)*

## 2026-11-06 — measured navigation UAT

- **Search omitted individual cases and the finance workbench.** *(code bug — Fixed)* Expected a case name or the existing practitioner-index label to reach its target. Search indexed only headings and glossary entries, so neither target type appeared. Cases now use a shared, versioned, retriable request; practitioner-index targets without headings are included. Next time, test named leaf destinations from a cold visit, including mode changes. Covered by `test/search.test.js` and `test/uat.cjs`.
- **Desktop contents bar covered opened case summaries.** *(code bug — Fixed)* Expected a jump to leave the summary visible. The fixed margin allowed for the masthead but not the wrapping sticky contents bar. Jumps now measure both sticky surfaces and move focus to the target. Next time, assert the summary's viewport position against the live sticky edge, not just that the details element is open.
- **Finance, supply and draft results required avoidable scrolling.** *(flow — Fixed)* Finance took four manual gestures on a phone after choosing a preset. Added explicit result/input jumps for finance and supply; generation focuses the draft output. The browser runner measures gestures separately from automatic jumps.
- **The first interaction counter counted an internal mode change as a user click.** *(test bug — Fixed)* Expected two clicks for search and selection; measured three for practitioner cases. The level switch calls a control programmatically. Count trusted browser click events and record mode changes separately.

### Review follow-ups (2026-11-06)

- **Search retry and exclusive-mode targets.** *(code bugs — Fixed)* Expected Enter on the retry button to retry, and a newcomer-only result to become visible from Practitioner. The dialog handled all Enter keys as result selection; index entries carried minimum levels but no exclusive-mode requirement. Limit selection keys to the input and retain the exclusive mode in each entry. Browser regressions now exercise both paths.
- **Mixed capture dates in the overview.** *(content bug — Fixed)* Expected each status to retain its evidence date. A single October header would also apply to November additions. Each overview status now carries its case's capture date. Keep capture dates with individual records when extending the collection.

- **Slow-network first-paint shift.** *(performance bug — Fixed, review round two)* Expected the first painted Learn layout to stay in place. With 4× CPU slowdown and 150 ms latency, deferred insertion of navigation moved visible content, producing 0.463 layout shift. Initial Learn contents, practitioner links and chooser now ship in HTML; saved presentation applies before paint. The same run measures 0.005 for fresh and saved-Practitioner visits. Next time, include a throttled first paint and persisted-mode visit; the acceptance runner now enforces a 0.1 ceiling.

- **PR-description update through the installed GitHub CLI.** *(tooling — worked around, 2026-11-06)* Expected `gh pr edit --body-file` to update the description. Its GraphQL request included the removed classic-projects field and failed. The REST pull-request update succeeded with the same body file. Next time, use the REST endpoint if the CLI reports `repository.pullRequest.projectCards` deprecation.
