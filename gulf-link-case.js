/**
 * gulf-link-case.js — the one buyer that links this demo to the next two.
 *
 * This is NOT one of the 12 examples and NOT part of the 44 -> 20 -> 12 research
 * sample. It is the same fabricated Gulf hospitality buyer used by the Commercial
 * Decision Desk sample (OPP-2026-008) and the Trade Profit Navigator (case
 * gulf-001), written in this demo's own field shape so the live qualification
 * rules can read it. Every value comes from that demo fixture; nothing here is
 * new evidence and nothing here is a real company.
 *
 * It never enters `records`, the counts, the matrix, the market map or the
 * decision-desk export.
 */
export const GULF_LINK_CASE = {
  id: "LINK-GULF",
  market: { country: "AE" },
  basis: "LINKED_DEMO_CASE",
  linkedOpportunity: "OPP-2026-008",
  linkedProfitCase: "gulf-001",
  name: "Gulf Coast Hospitality Procurement",
  buyerFit: "HIGH",
  categoryFit: "STRONG",
  importOpenness: "YES",
  originSourcing: "UNKNOWN",
  entryBarrier: "MEDIUM",
  sources: [
    { tier: "PRIMARY", note: "Demo RFP and product specification" },
    { tier: "SUPPORTING", note: "Demo procurement notice and referral call note" },
  ],
  // Unknowns the decision desk sample also carries; listed in the copy file.
  openQuestionKeys: ["origin", "volume", "payment", "approver"],
  planning: { quantityMetres: 12000, priceUsdPerMetre: 12, incoterm: "CIF", namedPlace: "Khalifa Port, Abu Dhabi" },
};
