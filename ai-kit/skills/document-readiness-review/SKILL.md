---
name: document-readiness-review
description: "Prepare a purpose- and stage-specific document inventory without reading or uploading actual documents. Use for document readiness review; do not use for credit decisions."
---

# Document Readiness Review

Prepare a purpose- and stage-specific document inventory without reading or uploading actual documents.

## Required inputs

Funding purpose, business stage, and applicable document availability statuses. Inspect the supplied input schema. Ask for missing required fields; never infer values.

## Procedure

1. Confirm the funding purpose and whether the business is operating or pre-revenue. Ask the provider for its actual requirements and reporting periods.
2. Use the document-checklist operation with an empty states object to determine applicable document IDs. Do not request the contents of bank statements, tax returns or personal IDs.
3. Ask the operator to mark only applicable records ready, missing or review; ready means marked available, not verified or accepted.
4. Rerun with those statuses; reconcile the checklist to the actual lender request and assign an owner or follow-up outside this tool for missing items.
5. Prioritize originals and material reconciliations. Share records only through authorized secure channels, not the agent conversation.

## Local execution

Use the existing local SDK `calculate("document-checklist", input)` after validation. If configured, the optional local MCP tool is `prep_document_checklist` with the input object as its arguments. Verify actual tool availability; if unavailable, mark the calculation unperformed.

## Deliverables

- Applicable document inventory and statuses
- Missing or review actions
- Provider-specific requirements still to confirm

## Boundaries

The checklist is educational preparation, not an eligibility or lender acceptance determination. Use synthetic or explicitly authorized, minimized summaries. Never request credentials, identifiers or borrower files. No automatic storage, financial submissions, or approval predictions. A local calculation does not guarantee the agent host keeps data local. Verify host policies and source records.

## Supporting resources

- Funding document inventory: https://ai-funding-prep-lab.vercel.app/downloads/preparation/document-inventory.md
- Document gap review prompt: https://ai-funding-prep-lab.vercel.app/downloads/preparation/document-gap-review.md
- Lender-ready document room playbook: https://ai-funding-prep-lab.vercel.app/downloads/preparation/document-room-preparation.md

## Local references

Read `references/input.schema.json`, `references/output.schema.json` and `references/example.json` before calling a tool. These files contain schemas and synthetic examples, not credentials or customer data.
