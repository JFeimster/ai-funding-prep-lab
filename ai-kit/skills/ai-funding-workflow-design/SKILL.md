---
name: ai-funding-workflow-design
description: "Select a practical AI-assisted funding task and produce verification steps and a reusable prompt. Use for ai funding workflow design; do not use for credit decisions."
---

# AI Funding Workflow Design

Select a practical AI-assisted funding task and produce verification steps and a reusable prompt.

## Required inputs

One supported workflow task and environment (existing software, new evaluation, or broker/team). Inspect the supplied input schema. Ask for missing required fields; never infer values.

## Procedure

1. Clarify the actual business task and bottleneck; distinguish financial analysis, forecasting, documents, planning and lender research.
2. Identify existing software and authorized data environment before suggesting additional tools. Use sanitized facts or synthetic summaries.
3. Call workflow-builder to retrieve task-specific tools to investigate, procedure and prompt. Verify current provider features, terms and pricing independently.
4. Adapt the prompt only to verified facts and the agreed task. Keep placeholders for missing facts; do not insert private identifiers or unapproved data.
5. Add a human review checkpoint and explicit reconciliation steps before using any AI output in a funding discussion.

## Local execution

Use the existing local SDK `calculate("workflow-builder", input)` after validation. If configured, the optional local MCP tool is `prep_workflow_builder` with the input object as its arguments. Verify actual tool availability; if unavailable, mark the calculation unperformed.

## Deliverables

- Task-specific tool options and procedure
- Copy-ready sanitized prompt
- Verification checkpoints and open questions

## Boundaries

No live AI model is called by the SDK. Do not imply vendor endorsements, current pricing or guaranteed accuracy. Use synthetic or explicitly authorized, minimized summaries. Never request credentials, identifiers or borrower files. No automatic storage, financial submissions, or approval predictions. A local calculation does not guarantee the agent host keeps data local. Verify host policies and source records.

## Supporting resources

- AI task and verification brief: https://ai-funding-prep-lab.vercel.app/downloads/preparation/workflow-brief.md
- AI workflow design prompt: https://ai-funding-prep-lab.vercel.app/downloads/preparation/bounded-workflow-design.md
- AI-assisted preparation workflow: https://ai-funding-prep-lab.vercel.app/downloads/preparation/ai-assisted-preparation.md

## Local references

Read `references/input.schema.json`, `references/output.schema.json` and `references/example.json` before calling a tool. These files contain schemas and synthetic examples, not credentials or customer data.
