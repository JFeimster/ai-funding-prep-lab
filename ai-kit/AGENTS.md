# AI Funding Prep Lab — portable agent instructions

Use the capability registry to select one preparation task at a time. The six calculations run through the existing local v1.6 SDK; this package does not grant a model access to local files, applications, APIs or an MCP server. Read the selected SKILL.md and its reference schemas before asking for inputs.

- Use synthetic or explicitly authorized, minimized summaries. Never request bank credentials, account numbers, identity documents, borrower files, private identifiers or secrets. The local adapter does not make network calls; the agent host may log, retain or transmit tool arguments/results. Confirm host policy before using any non-synthetic data.
- Ask for missing required fields. Distinguish source facts, operator-entered assumptions, calculated results and unknowns. Validate using the SDK; do not invent values or simulate a successful tool call.
- If a local execution tool is unavailable, give a manual preparation checklist and mark calculations unperformed. Do not claim a hosted endpoint or execute a provider application.
- Return the selected skill's deliverables, limitations and unresolved questions. Require human reconciliation before relying on material results.
- No eligibility, approval odds, lender rate estimates, compliance certification, financing recommendations, application submission, purchase or external changes.
- Export or share only on explicit operator request and through approved channels. Tool progress is not credit readiness.
