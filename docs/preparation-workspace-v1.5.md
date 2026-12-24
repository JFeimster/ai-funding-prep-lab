# AI Funding Prep Lab v1.5 — Preparation Workspace

- `/workspace/`: six guided steps using `engine.js` for calculations and shared preparation rules.
- `/reports/`: consolidated report with saved sections and explicit incomplete sections. Workspace and Reports switch views within one document using History API; no financial data is written to history or URLs. A new tab, reload or navigation away starts a new session. Save each step explicitly. The synthetic example is optional and remains labeled as synthetic, including after JSON reimport.
- JSON package version 1 contains only the known six step keys, validated numeric and enum inputs, and a provenance flag. Missing sections use null. Unknown fields, malformed values, unsupported versions and files larger than 64 KiB are rejected before changing the current package. Calculated results are recomputed rather than trusted from imported files.
- JSON export is the resume mechanism. Markdown, TXT and browser Print / Save PDF are report exports, not import formats. Exported files may contain sensitive financial figures; store them appropriately. Do not upload confidential data or identifiers. No automatic persistence, database, AI API, document upload, financial transmission, or change to the existing Tally form.
- Companion links use the existing resource library topic filter and standalone tools (new tab). Standalone inputs are independent. Existing allowlisted campaign labels and public partner IDs are carried through links; numeric inputs are never sent.
- Progress means saved preparation sections, not lender readiness, creditworthiness, compliance, or approval. The actual lender determines requirements. Existing six tools, compact iframe mode, 940 × 1200 Wix project defaults, distribution widgets and ZIPs are unchanged.

## Development

`npm run check` runs the existing and new regression tests; `npm run build` preserves existing resource/marketing packages and validates the two new pages. `npm start` serves the local app. `node scripts/generate-workspace.mjs` regenerates the two static pages from `scripts/workspace-pages.mjs`. Test with synthetic inputs only.
