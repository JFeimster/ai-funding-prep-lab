---
name: financing-conversation-prep
description: "Explore financing structures and prepare questions for a provider based on purpose and timing. Use for financing conversation preparation; do not use for credit decisions."
---

# Financing Conversation Preparation

Explore financing structures and prepare questions for a provider based on purpose and timing.

## Required inputs

Supported use of funds and funding timing category. Inspect the supplied input schema. Ask for missing required fields; never infer values.

## Procedure

1. Clarify the intended use of capital and whether timing is near-term, planned or unknown. Do not infer borrower eligibility.
2. Call financing-explorer to identify educational structures and questions; do not treat these as product recommendations.
3. Request current written provider terms, total cost, repayment frequency, collateral, guarantees, prepayment and required documents.
4. Compare terms using verified cash-flow assumptions and downside scenarios; flag unknowns instead of inventing rates or offers.
5. Prepare a neutral provider discussion agenda. Any application or financial commitment requires the operator’s separate decision.

## Local execution

Use the existing local SDK `calculate("financing-explorer", input)` after validation. If configured, the optional local MCP tool is `prep_financing_explorer` with the input object as its arguments. Verify actual tool availability; if unavailable, mark the calculation unperformed.

## Deliverables

- Structures to investigate
- Provider-specific questions and unanswered terms
- Timing considerations and next preparation actions

## Boundaries

No rate quote, approval probability, individualized credit advice or application submission is performed. Use synthetic or explicitly authorized, minimized summaries. Never request credentials, identifiers or borrower files. No automatic storage, financial submissions, or approval predictions. A local calculation does not guarantee the agent host keeps data local. Verify host policies and source records.

## Supporting resources

- Financing offer comparison worksheet: https://ai-funding-prep-lab.vercel.app/downloads/preparation/financing-comparison.md
- Financing offer question builder: https://ai-funding-prep-lab.vercel.app/downloads/preparation/offer-question-builder.md
- Financing conversation preparation playbook: https://ai-funding-prep-lab.vercel.app/downloads/preparation/financing-conversation-prep.md

## Local references

Read `references/input.schema.json`, `references/output.schema.json` and `references/example.json` before calling a tool. These files contain schemas and synthetic examples, not credentials or customer data.
