---
name: cash-flow-preparation
description: "Build a reconciled monthly baseline and downside reserve-gap analysis from authorized summaries. Use for cash flow preparation; do not use for credit decisions."
---

# Cash Flow Preparation

Build a reconciled monthly baseline and downside reserve-gap analysis from authorized summaries.

## Required inputs

Monthly opening cash, reserve target, projected collections/payments, and percentage assumptions. Inspect the supplied input schema. Ask for missing required fields; never infer values.

## Procedure

1. Confirm one currency and reporting basis; reconcile opening cash to source records. Remove duplicate transfers and nonoperating receipts from operating revenue.
2. Collect 1–12 months of expected cash receipts and payments, including existing debt obligations. Distinguish invoice dates from cash settlement dates. Ask for missing fields; never silently use zero.
3. Record baseline assumptions and explicitly supplied downside receipt and cost percentage changes. Use the cash-gap operation to calculate both cases.
4. Check every closing balance against opening balance plus receipts minus payments; reconcile the lowest month and reserve gap to the supplied target.
5. Explain opening shortfall separately from projected month-end shortfall. Flag intramonth timing, repayment costs and assumptions that the model does not capture.

## Local execution

Use the existing local SDK `calculate("cash-gap", input)` after validation. If configured, the optional local MCP tool is `prep_cash_gap` with the input object as its arguments. Verify actual tool availability; if unavailable, mark the calculation unperformed.

## Deliverables

- Baseline and downside monthly cash balances
- Lowest month, reserve gap and opening shortfall
- Assumptions, source reconciliation and unresolved questions

## Boundaries

A reserve gap is not a recommended loan amount; do not estimate approval or invent collections. Use synthetic or explicitly authorized, minimized summaries. Never request credentials, identifiers or borrower files. No automatic storage, financial submissions, or approval predictions. A local calculation does not guarantee the agent host keeps data local. Verify host policies and source records.

## Supporting resources

- Monthly cash flow worksheet: https://ai-funding-prep-lab.vercel.app/downloads/preparation/cash-flow-worksheet.md
- Cash flow reconciliation prompt: https://ai-funding-prep-lab.vercel.app/downloads/preparation/cash-flow-reconciliation.md
- Cash gap preparation playbook: https://ai-funding-prep-lab.vercel.app/downloads/preparation/cash-gap-preparation.md

## Local references

Read `references/input.schema.json`, `references/output.schema.json` and `references/example.json` before calling a tool. These files contain schemas and synthetic examples, not credentials or customer data.
