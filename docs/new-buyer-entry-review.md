# Make the first visit useful to a new power buyer

2026-12-25 · Review and implementation record. The user approved task entry, buyer responsibilities, the load brief and the storage correction.

The app already covers data-center contracts in depth. The next improvement should help a newcomer decide what to do with that material. Keep the general US PPA curriculum; use data centers alongside factories, offices and other electricity buyers.

## What the review found

Reviewed Learn and Data centers in a running local browser in Newcomer mode, then checked the relevant HTML, supply presets, glossary and backlog. This was a focused content/navigation review, not a full mobile or accessibility audit, and did not reverify the dated deal collection.

- The first choice is experience level. The course then puts settlement, drafting and project finance before Data centers. There is no equally prominent entry by immediate task.
- Learn already has a useful six-situation contract table and an eight-step signing path. Reuse them rather than add another framework.
- Data centers shows nine of seventeen cases in Newcomer mode. Its visible structure cards emphasize nuclear, SMRs, geothermal and on-site generation; connection terms remain behind a Practitioner switch.
- The load brief is described but has no worked blank/example. It asks for twelve months of hourly consumption without an alternative for an unbuilt site.
- The supply exercise accepts a load input, but all three strategy presets reset it to 1,000 MW. Small-load use needs more than a new heading.
- Learn teaches MW/MWh, but the reviewed primer and glossary do not explain IT load versus total facility load or PUE. The route table does not distinguish a tenant buying hosted capacity from the party contracting electricity.

## Three approaches

| Approach | Benefit | Cost / limitation |
| --- | --- | --- |
| Reorder and link existing lessons | Smallest change; useful to every beginner | Does not provide a practical first output |
| Add a short buyer-start exercise using existing tools | Connects learning to a load brief and a decision | Needs a little new, sourced content and preset work |
| Separate data-center course | Can go deep on campus development | Duplicates lessons, adds upkeep and narrows the product |

Recommend the first two together, in small passes.

## Prioritized changes

### 1. Start with the job and the buyer's control — high

Above the existing curriculum, offer compact links: **Understand a deal**, **Plan power for a site**, **Sell a project's output**. Keep Newcomer/Practitioner as a separate depth control. These are shortcuts, not new courses or progress systems.

For the site route, first ask: **Who holds the electricity supply contract?** Give a short comparison of a facility owner/operator, a tenant using leased capacity, and a customer buying cloud services. Treat responsibilities as questions to establish from the actual agreements, not universal rules by company type.

Suggested opening: “Start with your site, your power needs, and the contracts you control. Then work through delivery, cost and risk.”

Success: a first-time buyer can reach the relevant route and identify the party to contact without completing settlement or finance first. Maintain a direct generator route.

### 2. Make the essential distinctions visible to beginners — high

Put a short orientation before the case collection: connecting a site, buying electricity, managing price exposure, supporting a clean-electricity claim, and providing on-site reliability are different jobs. Link each to existing lessons. Bring the plain-language connection explanation into Newcomer mode; retain detailed tariffs and negotiations in Practitioner.

Consolidate the existing counterparty vocabulary table and transaction-map backlog items as part of this work. Show ordinary utility/retail service alongside advanced structures. This requires no new technology catalog.

Success: a learner can explain what evidence is still needed for a site to receive power after signing a generation agreement.

### 3. Turn the load brief into a worked exercise — high

Provide one copyable, printable page: location/utility, who holds the meter and contract, operating date, initial and later demand, hourly shape, acceptable interruptions, and unknowns with a named owner. Existing sites use interval records; proposed sites use explicitly labeled forecasts and low/base/high assumptions.

Add an optional data-center note distinguishing IT consumption from cooling and other facility consumption. PUE compares facility energy with IT energy over a consistent period; an annual PUE is not a peak-demand design guarantee. [DOE's design guide](https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf) provides the definition and measurement context.

Use an illustrative 10 MW site growing to 30 MW, with a paired industrial example. These numbers are teaching inputs, not market benchmarks. No GPU-to-MW estimator.

Success: the learner leaves with a usable brief, including uncertainties, rather than only a quiz score. Forecasting is already in the backlog; this is its smallest useful version.

### 4. Make the existing supply exercise work at smaller scales — medium

Rename the heading to **Match supply to demand**. Separate load size from strategy: changing strategy should preserve the chosen load and scale supply quantities consistently. Use suitable input increments for smaller examples; retain the current gigawatt example as an option.

Keep the representative-day limitation visible. Explain that the modeled uncovered quantity is an energy position; it is not an outage prediction. Do not describe every buyer's uncovered quantity as a spot purchase without specifying the residual supply arrangement.

Success: compare the same strategies for an illustrative small site and a gigawatt campus without silently resetting demand. Test proportional scaling and energy conservation.

### 5. Add a buyer-side worked cost and commitment example — medium

Extend the existing settlement lesson with a clearly hypothetical retail bill, separate VPPA settlement and a named residual exposure. Show which charges the assumed tariff includes, and keep collateral separate from electricity expense. Add one ramp-delay question: which obligations persist if the load arrives late?

Use a specified illustrative tariff/contract and verify its mechanics before implementation. Do not invent a universal all-in rate or imply a PPA strike fixes every bill component. Link to the existing risk table and credit-example backlog item.

Success: the learner distinguishes price per MWh, total billed cost and cash committed before operations.

### 6. Organize cases around decisions — medium

Reuse the existing contract-form filter backlog item and offer a small set of starting lessons: utility service, financial settlement, storage, and development failure. Keep all seventeen cases available. Link from the load brief and comparison exercise to the relevant case and its source documents.

Add a tenant checklist before adding more hyperscaler headlines: who supplies the electricity, what consumption data is available, and who documents and allocates environmental attributes? EPA explicitly discusses colocation tenants and REC allocation in its [procurement-on-behalf-of-others guide](https://www.epa.gov/system/files/documents/2022-05/renewable_electricity_procurement.pdf). This supports teaching the responsibility boundary; specific lease and service obligations still need agreement-specific evidence.

Success: a learner can find one relevant contract lesson without knowing a company name.

## First implementation boundary

Start with items 1–3: reuse the route table, surface connection basics, and provide the one-page brief. Add a short scenario checkpoint where the learner identifies the next document or counterparty. Keep career material optional. Defer new tariffs, live pricing, a GPU calculator, a new course tab and a full hourly model.

Before release: verify route links and mode transitions in the browser at 375×812 and desktop, keyboard focus and touch targets, and that beginners can complete the brief without switching modes. Run the repository tests. Any later simulator changes need the math tests plus live strategy/input checks.

## Accuracy correction to include

Learn's “It can't be stored” heading was misleading and conflicted with the storage lessons. Corrected in `36ed974`: balancing generation, demand and storage flows, plus storage's power, duration and loss limits. Source: [EIA's storage explainer](https://www.eia.gov/energyexplained/electricity/energy-storage-for-electricity-generation.php).

## Implementation contract

Task links reuse the existing scroll/focus mechanism and remain visible in both experience modes. A link may specify a destination view; when clicked, that view finishes loading before the target is focused. Neither choosing a task nor reading the site orientation changes course completion or experience level. The site route connects a responsibility checklist to the existing contract table and signing sequence; it does not introduce another transaction map.

Implemented task entry and responsibility/orientation content. Browser checks at 375×812 reached the site and generator targets, crossed to the existing utility-contract comparison, and retained Newcomer mode. The deal shortcut also worked in Practitioner. Focus followed each target; the mobile view had no horizontal content overflow. Static cross-view checks guard wrong-view targets and duplicate navigation handlers.

The load brief will be an editable text worksheet with a blank template and two separate, read-only worked examples (a factory and a compute facility). Opening an example must not replace the user's work. Copy and download use exactly the current worksheet text; copy failure leaves selectable text and an explicit message. Empty content cannot be exported. A print action prints the current worksheet, including text beyond the editing viewport. Inputs stay in the page, without persistence or network transmission. Success means a new user can record measured data or labeled forecasts, unknowns and owners, and take that brief away without changing experience mode.

Implemented the worksheet and both examples, with an optional PUE explanation and a ninth Learn checkpoint question about a tenant's first diligence step. Existing bid/signing instructions now accept labeled forecasts for unbuilt sites. The browser preserved edited text when opening an example and switching tabs; clipboard and downloaded text matched the entered sample exactly. Native tests cover export text, empty input, clipboard rejection/unavailability and print preparation/cleanup. Browser checks at 375×812 and 1440×900 covered themes, focus, overflow, actions and checkpoint feedback. The host did not expose the native print dialog, so visual print-preview/pagination verification remains a limitation; no physical print was sent.

Final review: clarified supply-route identification versus service-contract execution and the company/account-manager distinction in the factory example. Detailed evidence and remaining verification limits are in `uat.md` (December 25). The new material retains ordinary industrial and commercial examples; no data-center-specific course, schema changes or dependencies were added.
