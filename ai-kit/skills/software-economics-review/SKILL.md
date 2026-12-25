---
name: software-economics-review
description: "Model the economics of a software subscription using measured hours and explicit assumptions. Use for software economics review; do not use for credit decisions."
---

# Software Economics Review

Model the economics of a software subscription using measured hours and explicit assumptions.

## Required inputs

Monthly cost, measured monthly hours saved, hourly value, setup cost and integer horizon of 1–60 months. Inspect the supplied input schema. Ask for missing required fields; never infer values.

## Procedure

1. Collect recurring cost and one-time training/setup expense; confirm the evaluation horizon.
2. Measure net hours saved after review, rework and adoption time. Ask for a defensible hourly value; distinguish time value from cash savings.
3. Run tool-roi on those explicit assumptions. Treat unavailable break-even or payback as not applicable, not zero.
4. Compare results against existing software and a realistic lower-adoption case using the same engine. Identify assumptions with the greatest effect.
5. Discuss actual budget and pilot measurement before a purchasing decision; do not promise returns.

## Local execution

Use the existing local SDK `calculate("tool-roi", input)` after validation. If configured, the optional local MCP tool is `prep_tool_roi` with the input object as its arguments. Verify actual tool availability; if unavailable, mark the calculation unperformed.

## Deliverables

- Recurring modeled net value and horizon economics
- Break-even hours, payback and modeled ROI where applicable
- Assumptions, sensitivity and pilot measurement plan

## Boundaries

Time value does not equal guaranteed cash savings or additional revenue. Use synthetic or explicitly authorized, minimized summaries. Never request credentials, identifiers or borrower files. No automatic storage, financial submissions, or approval predictions. A local calculation does not guarantee the agent host keeps data local. Verify host policies and source records.

## Supporting resources

- AI subscription economics worksheet: https://ai-funding-prep-lab.vercel.app/downloads/preparation/subscription-economics.md
- AI ROI assumptions review prompt: https://ai-funding-prep-lab.vercel.app/downloads/preparation/roi-assumption-review.md
- AI software trial evaluation playbook: https://ai-funding-prep-lab.vercel.app/downloads/preparation/software-trial-evaluation.md

## Local references

Read `references/input.schema.json`, `references/output.schema.json` and `references/example.json` before calling a tool. These files contain schemas and synthetic examples, not credentials or customer data.
