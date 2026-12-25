---
name: financial-data-safety-review
description: "Review six data-handling controls before sharing financial or borrower information. Use for financial data safety review; do not use for credit decisions."
---

# Financial Data Safety Review

Review six data-handling controls before sharing financial or borrower information.

## Required inputs

Statuses (yes, no, unknown) for authorized account, retention/training, minimization, consent, access and verification. Inspect the supplied input schema. Ask for missing required fields; never infer values.

## Procedure

1. Identify the intended data category and approved tool/account without collecting the data itself.
2. Confirm current retention, deletion, sharing and training settings with an authorized reviewer; remove unnecessary identifiers.
3. Check borrower authorization, least-privilege access and source-record verification. Mark unverified controls unknown rather than yes.
4. Call data-safety with the status map. Review unresolved and unknown controls and identify corrective actions before sharing.
5. Escalate unresolved policy or consent questions to the responsible reviewer. Keep actual financial records in the approved secure system.

## Local execution

Use the existing local SDK `calculate("data-safety", input)` after validation. If configured, the optional local MCP tool is `prep_data_safety` with the input object as its arguments. Verify actual tool availability; if unavailable, mark the calculation unperformed.

## Deliverables

- Six controls with confirmed/unresolved/unknown status
- Required corrective actions before sharing
- Escalation or human review questions

## Boundaries

A completed checklist is not permission to disclose information or a legal, security or compliance certification. Use synthetic or explicitly authorized, minimized summaries. Never request credentials, identifiers or borrower files. No automatic storage, financial submissions, or approval predictions. A local calculation does not guarantee the agent host keeps data local. Verify host policies and source records.

## Supporting resources

- Financial data sharing review: https://ai-funding-prep-lab.vercel.app/downloads/preparation/data-sharing-review.md
- AI financial privacy control review prompt: https://ai-funding-prep-lab.vercel.app/downloads/preparation/privacy-control-review.md
- Safe AI financial data handling playbook: https://ai-funding-prep-lab.vercel.app/downloads/preparation/safe-ai-data-handling.md

## Local references

Read `references/input.schema.json`, `references/output.schema.json` and `references/example.json` before calling a tool. These files contain schemas and synthetic examples, not credentials or customer data.
