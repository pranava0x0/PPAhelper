/* quiz-banks.js — checkpoint question banks, one per course stop.
   Shared browser + Node (flow.test.js) like settle-core.js.
   Every question is answerable from that stop's own page content —
   same numbers, same wording, no outside facts. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PPA_QUIZ_BANKS = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  return {

    /* Learn — the on-ramp + the settlement mechanic */
    learn: [
      {
        prompt: "A PPA is priced in $/MWh. What does a megawatt-hour measure?",
        opts: [
          { t: "Energy delivered over time", correct: true },
          { t: "Power being produced right now" },
          { t: "The plant's maximum possible output" },
          { t: "The grid's operating frequency" }
        ],
        explain: "Watts measure power right now; a watt-hour measures energy used over time. A 100 MW solar farm hits 100 MW only at full sun — at a ~25% capacity factor it makes about 219,000 MWh a year, not 876,000. PPAs buy that energy, priced in $/MWh."
      },
      {
        prompt: "In the market's cast of characters, who is \"the load\"?",
        opts: [
          { t: "Whoever consumes the power — you, or a data center", correct: true },
          { t: "The generator selling the power" },
          { t: "The ISO/RTO running the market" },
          { t: "The transmission lines carrying the power" }
        ],
        explain: "Generators make the power, a grid operator moves and balances it, a utility delivers it and bills you, and the consumer is the load. A PPA is a contract between a generator (the seller) and a buyer."
      },
      {
        prompt: "What is the locational marginal price (LMP)?",
        opts: [
          { t: "The price at a specific grid location, set by the last plant needed to meet demand", correct: true },
          { t: "The retail rate on your utility bill" },
          { t: "The fixed price written into a PPA" },
          { t: "A federal tax on wholesale power" }
        ],
        explain: "Operators stack plants cheapest-first; the last one needed sets the price at each point on the grid. When demand spikes or the grid is congested, that price can jump enormously — and it's exactly what a PPA settles against."
      },
      {
        prompt: "Why does a developer need a signed PPA before construction starts?",
        opts: [
          { t: "The long-term contracted revenue is what lets the project raise debt", correct: true },
          { t: "FERC requires a PPA before any plant is built" },
          { t: "It locks in the price of solar panels" },
          { t: "The ISO refuses to interconnect uncontracted projects" }
        ],
        explain: "Bankability: a creditworthy buyer's long-term contract is the predictable revenue lenders need. No offtake, no project — which is why PPAs are a major route to financing wind and solar in the merchant (ISO/RTO) regions (~27 GW contracted by corporate buyers in 2025)."
      },
      {
        prompt: "In a virtual PPA (VPPA), what does the buyer actually receive?",
        opts: [
          { t: "Financial settlement against the strike, plus the RECs — no electrons", correct: true },
          { t: "Physical delivery of power to its meter" },
          { t: "An ownership stake in the project" },
          { t: "Capacity payments from the ISO" }
        ],
        explain: "No electrons reach the buyer. The deal settles purely financially as a contract-for-differences and the renewable energy certificates transfer — this has been the most common corporate PPA model in the US. In a physical PPA, electrons and title actually flow."
      },
      {
        prompt: "Strike $50/MWh; the market price averages $38 this month. Which way does the settlement flow?",
        opts: [
          { t: "The buyer pays the generator the $12 difference", correct: true },
          { t: "The generator pays the buyer the $12 difference" },
          { t: "No payment — settlement only happens above the strike" },
          { t: "The ISO covers the gap" }
        ],
        explain: "Market price below the strike: the buyer pays the generator the difference, so the generator gets its fixed revenue regardless of the market. Above the strike it reverses — the generator pays the buyer. That two-way swap is the whole mechanic."
      },
      {
        prompt: "A company has offices in several regulated utility territories and wants to support one new wind project without routing its power to each meter. Which route should it test first?",
        opts: [
          { t: "A VPPA alongside its existing retail supply", correct: true },
          { t: "A behind-the-meter physical PPA at every office" },
          { t: "A gas tolling agreement" },
          { t: "An interruptible large-load tariff" }
        ],
        explain: "A VPPA lets a buyer settle financially with one project and receive its RECs while keeping the retail supply already serving each site. The project's market and settlement hub still have to support the transaction."
      },
      {
        prompt: "What should a buyer prepare before asking developers for PPA bids?",
        opts: [
          { t: "A load brief with measured use or a labeled forecast, growth, location, target date, and procurement requirements", correct: true },
          { t: "A finished long-form PPA with no open terms" },
          { t: "Only its annual electricity bill" },
          { t: "A final board approval for an unnamed project" }
        ],
        explain: "The procurement starts with the need. A load brief gives every bidder the same hourly use or forecast, ramp, site, timing, and goal. For an unbuilt site, label assumptions and unknowns rather than invent consumption history. Annual MWh alone hides the shape and open hours that the contract must cover."
      },
      {
        prompt: "You lease space for a new operation and electricity is billed by the facility operator. What should you establish first?",
        opts: [
          { t: "Who holds the supply contract, what the lease covers, and which consumption records the operator can provide", correct: true },
          { t: "Which generator will sign your direct physical PPA" },
          { t: "A renewable certificate purchase that guarantees the site opens on time" },
          { t: "A load forecast presented as twelve months of measured use" }
        ],
        explain: "Start with the operator and the actual lease or service agreement. Establish the account holder, your procurement rights, the metering boundary and the evidence available. Leasing space does not by itself establish who can contract electricity or claim its environmental attributes."
      }
    ],

    /* Settlement simulator — the cash flows you just ran */
    simulator: [
      {
        prompt: "Hub-settled VPPA, strike $43/MWh. This month the hub LMP averages $51 and 25,000 MWh settle. Who pays whom?",
        opts: [
          { t: "Generator pays the buyer $200,000", correct: true },
          { t: "Buyer pays the generator $200,000" },
          { t: "Generator pays the buyer $1,075,000" },
          { t: "Nothing — the strike is fixed" }
        ],
        explain: "Settlement = (LMP − strike) × volume = ($51 − $43) × 25,000 = +$200,000. Positive means the generator pays the buyer, making the buyer whole at its strike."
      },
      {
        prompt: "Strike $45/MWh and a $6 node-to-hub spread. What does the developer actually realize per MWh?",
        opts: [
          { t: "$39 — the strike minus the spread", correct: true },
          { t: "$45 — the strike protects it" },
          { t: "$51 — the strike plus the spread" },
          { t: "$6 — only the spread" }
        ],
        explain: "The swap settles at the hub, but the developer earns only its node price for actual energy sales (node = hub − spread). Its realized price is strike − spread = $39. A $5–8 spread is typical in ERCOT; a congestion event can hit $40+."
      },
      {
        prompt: "A month prints LMP = −$20 with a $45 strike and no price floor. Who pays whom, and how much per MWh?",
        opts: [
          { t: "The buyer pays the generator $65 — the strike plus the full negative price", correct: true },
          { t: "The generator pays the buyer $65" },
          { t: "The buyer pays $45 — never more than the strike" },
          { t: "Nothing — negative prices void the swap" }
        ],
        explain: "Settlement = (LMP − strike) = (−$20 − $45) = −$65, and negative means the buyer pays the generator — here the strike plus the magnitude of the negative price, $65/MWh. That blowout on the buyer is exactly why VPPAs often floor the floating price at $0, capping the buyer's payment at the strike."
      },
      {
        prompt: "Why does a 100 MW solar project settle far less volume than 100 MW × 8,760 hours?",
        opts: [
          { t: "Capacity factor — it only generates when the sun is there (~25%)", correct: true },
          { t: "The ISO curtails all solar at night by rule" },
          { t: "The strike price caps monthly volume" },
          { t: "Transmission losses absorb the rest" }
        ],
        explain: "Annual generation = MW × 8,760 h × capacity factor. At ~25% for solar that's about 219,000 MWh, not 876,000 — and settled volume follows what's actually generated."
      }
    ],

    /* Drafting — kept verbatim from the original self-check */
    drafting: [
      {
        prompt: "A hub-settled VPPA has a strike of $45/MWh. This month the hub LMP averages $62/MWh and the project generates 20,000 MWh. Who pays whom?",
        opts: [
          { t: "Generator pays the buyer $340,000", correct: true },
          { t: "Buyer pays the generator $340,000" },
          { t: "Generator pays the buyer $1,240,000" },
          { t: "No payment — the strike is fixed" }
        ],
        explain: "Settlement = (LMP − strike) × volume = ($62 − $45) × 20,000 = +$340,000. Positive means the market is above the strike, so the generator pays the buyer — making the buyer whole at its $45 strike."
      },
      {
        prompt: "Same deal (strike $45, hub LMP $62), but the project's own node settled at $40 that month — a $22 node-to-hub spread. What did the developer actually realize per MWh?",
        opts: [
          { t: "$23/MWh", correct: true },
          { t: "$45/MWh — the strike protects it" },
          { t: "$40/MWh — the node price" },
          { t: "$62/MWh — the hub price" }
        ],
        explain: "Developer realized = strike − (hub − node) = $45 − ($62 − $40) = $45 − $22 = $23/MWh. It earns $40 selling energy at its node, then pays the buyer $62 − $45 = $17 on the hub-settled swap: $40 − $17 = $23. That gap is basis risk biting."
      },
      {
        prompt: "In a standard hub-settled VPPA, who bears basis risk — the node-to-hub price gap?",
        opts: [
          { t: "The developer / seller", correct: true },
          { t: "The buyer" },
          { t: "The ISO/RTO" },
          { t: "Split 50/50 by default" }
        ],
        explain: "The buyer's hedge references the hub; the developer earns its local node price but settles at the hub, so it absorbs the node-to-hub difference. Choosing the settlement point is the single most consequential economic term in the contract."
      },
      {
        prompt: "Developer and corporate buyer are negotiating a VPPA's settlement point. Which opening positions are typical?",
        opts: [
          { t: "Developer asks for node settlement or a basis collar; buyer asks for the hub", correct: true },
          { t: "Developer asks for hub settlement to avoid congestion; buyer asks for the node" },
          { t: "Both ask for the node, because that is where the project really sells power" },
          { t: "Both ask for the hub, because hub prices swing less than any single node" }
        ],
        explain: "The developer earns its node price, so settling at the node, or capping the node-to-hub gap with a basis collar, keeps basis off its books. The buyer's own costs track the hub, so a hub-settled swap is its cleaner hedge. The usual outcome is hub settlement with basis on the seller, which is why the Sunridge August wipe lands on the developer."
      },
      {
        prompt: "A company's load sits in Georgia (regulated, no in-state organized market). It wants to hedge a solar project located in ERCOT. What's the natural fit?",
        opts: [
          { t: "A virtual PPA settled at an ERCOT hub", correct: true },
          { t: "A physical retail PPA in Georgia" },
          { t: "Nothing — a VPPA needs the buyer to have retail choice" },
          { t: "A behind-the-meter PPA at the Georgia site" }
        ],
        explain: "A VPPA is a purely financial hedge: the buyer keeps its Georgia retail supply and separately settles a swap against the ERCOT hub where the project lives. What a VPPA needs is the project in an organized wholesale market with a liquid LMP — not retail choice in the buyer's territory."
      },
      {
        prompt: "A 20-year PPA between an independent power producer and an investment-grade regulated utility. What's the typical credit-support structure?",
        opts: [
          { t: "One-way: the seller posts security; the IG utility usually posts none", correct: true },
          { t: "Two-way: both parties post letters of credit" },
          { t: "Neither party posts anything" },
          { t: "The ISO guarantees both sides' payments" }
        ],
        explain: "Utility PPAs are classically one-way — the seller posts 6–18 months of expected payments via an LC or guarantee, and the investment-grade utility's balance sheet is the security. Corporate VPPAs, by contrast, are often two-way."
      },
      {
        prompt: "Why do VPPAs increasingly add a $0 floor on the Floating Price?",
        opts: [
          { t: "Without it, a negative LMP makes the buyer pay the strike plus the full negative price", correct: true },
          { t: "To cap the buyer's upside when prices spike" },
          { t: "Because RECs can't be issued at negative prices" },
          { t: "To shorten the contract term" }
        ],
        explain: "When LMP goes below zero (routine in wind- and solar-heavy ERCOT, CAISO, SPP), settlement = (LMP − strike) × volume balloons in the buyer's-payment direction: the buyer owes the generator the strike plus the magnitude of the negative price. Flooring the Floating Price at $0 caps the buyer's exposure."
      }
    ],

    /* Draft PPA — the practice-template generator you just drove */
    ppadraft: [
      {
        prompt: "In the generated draft, what do the [IN BRACKETS] markers flag?",
        opts: [
          { t: "Every negotiable position — what's still yours to fill in or bargain", correct: true },
          { t: "Clauses the law requires verbatim" },
          { t: "Sections the generator failed to complete" },
          { t: "Defined terms that have a glossary entry" }
        ],
        explain: "The tool marks every negotiable position [IN BRACKETS] so you can see exactly what's still open — party names and states, dates, the optional price floor, credit support, governing law. Nothing in brackets is settled."
      },
      {
        prompt: "The output is labeled a \"practice template only.\" What does that mean for using it?",
        opts: [
          { t: "It's a learning draft and starting point — don't sign or rely on it without a qualified energy attorney", correct: true },
          { t: "It's execution-ready the moment the brackets are filled" },
          { t: "It's binding once both parties download the same copy" },
          { t: "It can be filed with FERC as-is" }
        ],
        explain: "A real VPPA is a bespoke, heavily negotiated contract. The page warns you not to sign or rely on the generated draft for a real transaction without review by a qualified energy attorney — it's for learning and as a first draft."
      },
      {
        prompt: "You pick an ISO/RTO and a strike price. Which draft term does the generator derive from your ISO choice?",
        opts: [
          { t: "The settlement point — the hub whose LMP the swap floats against", correct: true },
          { t: "The strike price" },
          { t: "The contract term in years" },
          { t: "The buyer's state of formation" }
        ],
        explain: "Choosing the ISO auto-fills the settlement point — the hub where the Floating Price (LMP) is measured (ERCOT North, PJM Western, CAISO NP15, and so on). Strike, term, and party details are yours to set; the settlement point follows from the market the project lives in."
      }
    ],

    /* Project finance — the workbench you just used */
    projfin: [
      {
        prompt: "Lenders set a minimum DSCR of 1.25×. What must be true in every year of the debt?",
        opts: [
          { t: "Cash available for debt service must cover the debt payment 1.25 times over", correct: true },
          { t: "Debt can be at most 1.25× the sponsor's equity" },
          { t: "Revenue must grow 25% per year" },
          { t: "The equity IRR must exceed 25%" }
        ],
        explain: "DSCR is CFADS ÷ debt service. Lenders size the loan so the level annual payment equals CFADS ÷ target DSCR — the cushion that keeps the debt safe when output or prices wobble."
      },
      {
        prompt: "Why does a higher PPA price let the project carry more debt?",
        opts: [
          { t: "More revenue means more CFADS, so a bigger payment passes the same DSCR test", correct: true },
          { t: "Lenders charge a lower interest rate on expensive power" },
          { t: "The ITC grows with the PPA price" },
          { t: "It doesn't — debt only depends on capex" }
        ],
        explain: "Revenue = generation × PPA price, CFADS = revenue − opex, and the supportable debt is the amount whose level payment equals CFADS ÷ DSCR, present-valued over the tenor. Push the price up in the workbench and watch the debt bar grow (until the 75% gearing cap binds)."
      },
      {
        prompt: "Why won't lenders size debt beyond the PPA term?",
        opts: [
          { t: "After the PPA the project sells at uncertain merchant prices — risk equity bears, not debt", correct: true },
          { t: "FERC prohibits longer amortization" },
          { t: "Solar panels stop working when the PPA ends" },
          { t: "RECs expire with the contract" }
        ],
        explain: "Contracted years fund the debt; the merchant tail is uncontracted upside — and downside — that equity underwrites. If merchant prices hold, the sponsor's IRR climbs; if renewables cannibalize midday prices, the tail is worth far less. That's why a longer PPA is worth real money to a developer."
      },
      {
        prompt: "In the workbench's capital stack, what does the investment tax credit (ITC) do?",
        opts: [
          { t: "Returns ~30% of capex to equity as cash in year 1", correct: true },
          { t: "Reduces the PPA strike price" },
          { t: "Repays the senior lenders first" },
          { t: "Covers the project's operating costs" }
        ],
        explain: "At construction the project is funded by senior debt and sponsor equity; the ITC then comes back to equity as year-1 cash (the model assumes post-IRA transferability, and a project that still qualifies under the July 2025 law). Route it through a tax-equity partnership flip instead and the tax-equity investor takes most of the credit and early cash, lowering the sponsor's own return."
      },
      {
        prompt: "A solar project did not begin construction by Jul 4, 2026. What does that do to the PPA price it needs?",
        opts: [
          { t: "In service by end-2027 keeps the credit; otherwise it needs a higher price", correct: true },
          { t: "Nothing: the 2025 law kept wind and solar credits at full value through 2033" },
          { t: "Its price falls, because a larger depreciation deduction replaces the credit" },
          { t: "It must move to a node-settled VPPA, since hub settlement loses the credit" }
        ],
        explain: "Under the July 2025 law a wind or solar project that began construction by Jul 4, 2026 escapes the in-service deadline; a later start must be in service by Dec 31, 2027 to claim the credit. Miss it and the ITC the workbench assumes (30% of capex) is gone, so the same debt and equity need a higher PPA price — set the tax-credit share to 0 and watch. Storage, nuclear and geothermal keep full credits for construction starting through 2033."
      }
    ],

    /* Data centers — structures and the demand shock */
    datacenter: [
      {
        prompt: "What is the binding constraint pushing data-center buyers toward nuclear restarts, on-site gas, and geothermal?",
        opts: [
          { t: "Speed-to-power — getting large, firm, 24/7 megawatts faster than the grid can build", correct: true },
          { t: "REC prices rising too fast" },
          { t: "State renewable mandates" },
          { t: "Cheap midday solar flooding the market" }
        ],
        explain: "US data-center demand more than doubled from 2018 to 2024 and could reach up to roughly 12% of US electricity by 2028. Speed-to-power is now the constraint — pushing deals toward firm sources, on-site generation, and direct ownership."
      },
      {
        prompt: "Why did Amazon and Talen restructure their Susquehanna co-location deal as front-of-meter retail in June 2025?",
        opts: [
          { t: "It sidesteps the FERC co-location dispute — the load becomes a normal grid-connected retail customer", correct: true },
          { t: "The nuclear plant was being retired" },
          { t: "Co-location turned out to be slower to energize" },
          { t: "The RECs couldn't transfer behind the meter" }
        ],
        explain: "FERC rejected Talen's amended interconnection agreement for the behind-the-meter AWS co-location in Nov 2024 amid cost-allocation questions. The June 2025 restructure keeps the firm nuclear supply while the load pays the grid charges it had avoided — a normal front-of-meter retail arrangement."
      },
      {
        prompt: "Under a gas tolling agreement, who bears fuel-price risk — and why?",
        opts: [
          { t: "The buyer — it supplies the gas and pays a fixed toll, so the spark spread is its gain or loss", correct: true },
          { t: "The plant owner — it operates the turbines" },
          { t: "The pipeline — it delivers the fuel" },
          { t: "Nobody — fuel cost is passed to the grid" }
        ],
        explain: "A toll splits the plant into two businesses: the owner earns a fixed $/kW-month capacity payment for keeping the machine available at a guaranteed heat rate, while the buyer procures the fuel, schedules dispatch, and takes the power. Cheap gas widens the buyer's spark spread; a gas spike is the buyer's loss. A fixed-price ESA is the opposite — the seller embeds the fuel hedge and charges for it."
      },
      {
        prompt: "In a hybrid solar + storage PPA, what does the storage part of the price typically pay for?",
        opts: [
          { t: "The battery's availability — a storage adder or $/kW-month capacity payment, on top of the energy price", correct: true },
          { t: "Extra RECs the battery generates" },
          { t: "The buyer's transmission charges" },
          { t: "A discount for charging at negative prices" }
        ],
        explain: "The battery doesn't generate — it shifts. So hybrid PPAs price it as availability: a storage adder on the energy price or a separate capacity payment, backed by availability and round-trip-efficiency guarantees. The negotiated clauses are the charging rules (grid vs. solar-only, which drives tax treatment and which generation attributes can be assigned to stored output) and degradation over the term."
      },
      {
        prompt: "Why do utilities demand minimum-take charges, collateral, and exit fees in large-load ESAs?",
        opts: [
          { t: "To protect existing ratepayers — if the load never materializes, the wires and plants built for it must not become everyone else's bill", correct: true },
          { t: "To maximize profit on each data center" },
          { t: "Because FERC requires identical terms for all customers" },
          { t: "To discourage data centers from connecting at all" }
        ],
        explain: "ERCOT tracked ~475 GW of large-load requests by June 2026 — over five times its all-time peak — and most of it is phantom load shopped into several queues at once. Minimum-take charges, security postings ($50,000/MW under ERCOT's SB6 process), and termination payments make the load, not existing ratepayers, carry the cost of infrastructure built on its promise."
      },
      {
        prompt: "A 1,000 MW campus signs one 1,000 MW solar PPA. What does that actually cover?",
        opts: [
          { t: "Roughly a quarter of its annual energy — and none of it at night. The rest is an open position bought at spot", correct: true },
          { t: "All of it — nameplate matches the load" },
          { t: "All daytime needs, and the RECs cover the night hours" },
          { t: "Nothing usable — solar can't serve data centers" }
        ],
        explain: "Utility-scale solar runs at ~25% annual capacity factor (EIA), concentrated in daylight hours, while the campus draws flat 24/7. RECs transfer generation attributes; they do not deliver electricity at night. This mismatch is why gigawatt buyers assemble stacks — an anchor firm block, shaped renewables, storage, a dispatchable toll — instead of one contract. The 'Serve the load' builder models the resulting open position."
      },
      {
        prompt: "Why does a gigawatt buyer lock the firm anchor block (existing nuclear, geothermal) before sizing its batteries?",
        opts: [
          { t: "Firm, long-tenor deals take longest to negotiate and finance; batteries build fastest, so they're sized last against the gap that remains", correct: true },
          { t: "Batteries are always the most expensive resource" },
          { t: "Regulators require firm power to be contracted first" },
          { t: "Storage RECs expire before nuclear RECs" }
        ],
        explain: "Sequencing runs on lead time. A 20-year nuclear block needs years of negotiation, approvals, and financing; a battery toll can be in service in one or two. So the program locks the slowest, scarcest piece first and sizes the fastest piece deliberately late — against the holes the anchor leaves, which the stack builder makes visible."
      },
      {
        prompt: "How does 24/7 hourly carbon-free matching differ from annual REC matching?",
        opts: [
          { t: "Carbon-free supply must match consumption every hour in the region, not net out across a year", correct: true },
          { t: "It's the same thing, purchased monthly" },
          { t: "It only counts nuclear power" },
          { t: "It's cheaper because midday solar is abundant" }
        ],
        explain: "Hourly matching checks the specified generation mix against consumption in each hour and region. Annual REC matching checks an annual MWh total. The hourly requirement exposes delivery gaps and can increase procurement costs; it does not itself establish physical delivery."
      },
      {
        prompt: "In the NIPSCO × Amazon special contract (IURC Cause 46322, June 2026), who builds the new gas and battery capacity and how does it reach the data center?",
        opts: [
          { t: "A non-regulated NIPSCO affiliate (GenCo) builds it and sells the output to NIPSCO under a PPA; NIPSCO then serves Amazon at retail", correct: true },
          { t: "Amazon signs a virtual PPA with a third-party developer and keeps buying grid power from NIPSCO at the standard industrial tariff" },
          { t: "NIPSCO builds the plants in its regulated rate base and recovers the cost from all customers through base rates over the plants' lives" },
          { t: "Amazon builds behind-the-meter gas turbines on the campus itself and NIPSCO supplies only standby and backup service" }
        ],
        explain: "GenCo owns the dedicated plants and files its sales at MISO and FERC, so other NIPSCO customers are not on the hook for them. Those customers also receive about $1B of Shared System Charge credits over the 15 years."
      },
      {
        prompt: "Google's Oct 2026 Constellation deal pays for 890 MW of reactor uprates. Why does that answer the additionality objection to existing-nuclear PPAs?",
        opts: [
          { t: "It funds incremental output at operating reactors, rather than just changing the buyer of existing output", correct: true },
          { t: "An uprated reactor earns two RECs for every MWh it produced before the upgrade" },
          { t: "PJM treats any nuclear PPA longer than 15 years as additional under its rules" },
          { t: "The plant's existing output is retired, so Google's purchase replaces it 1:1" }
        ],
        explain: "An uprate increases a reactor's generating capacity. Changing the buyer of existing output alone does not. The contracted 890 MW in this case refers to planned additional capacity, subject to the required approvals and work. The trade is schedule risk: Google now waits on construction and licensing, from first output in 2028 to the end of 2032."
      },
      {
        prompt: "In a customer-funded utility build (DTE × Google, Black Hills × Google), which terms keep other ratepayers from paying if the data center leaves early?",
        opts: [
          { t: "A term matched to cost recovery, plus exit charges and advances or collateral", correct: true },
          { t: "A REC price high enough for the utility to resell credits if the load leaves" },
          { t: "A FERC transmission rate that spreads the plant's cost across the whole RTO" },
          { t: "A short contract, so the utility can find a replacement customer sooner" }
        ],
        explain: "The commission's question is stranded cost: if the load leaves, who pays for what was built? DTE's answer is a 20-year term against a 5-year standard; Black Hills' is $399M of refundable advances, agreements to 2048 and a cost-adjustment mechanism. A term shorter than the cost recovery, or cost spread over other customers, is what the five commission tests on this tab are built to catch."
      }
    ]
  };
}));
