<img width="1200" height="825" alt="screenshot-compressed" src="https://github.com/user-attachments/assets/97a99db7-5ac6-4651-996d-27b969f62932" />

# AI Funding Prep Lab — v1.10.0

**Get the numbers straight. Then seek capital.** A static, local-first collection of six interactive tools from Moonshine Capital's [AI Tools for Business Funding](https://www.distilledfunding.com/post/ai-tools-for-business-funding) article. Independently branded, built to embed and link from Wix, newsletters, groups and video descriptions. The home page reuses the approved article workflow illustration.

## Start locally

No runtime packages, keys, database, sign-up, AI API or external service required to run the tools. Node.js 20+ (22+ recommended) is only needed for the included local preview, tests and static packaging. Do not open the HTML with file://; ES modules and absolute asset routes require HTTP.

```sh
git clone https://github.com/JFeimster/ai-funding-prep-lab.git
cd ai-funding-prep-lab
npm run check
npm start
```

Open [the local preview](http://127.0.0.1:8080/). Press Ctrl+C to stop it. `npm run build` copies public assets to `dist/`. On Windows PowerShell, use `npm.cmd` if the shell blocks `npm.ps1`.

## Tools

| Route | Actual functionality |
|---|---|
| `/cash-gap/` | 1–12 months, rolling cash balances, baseline and downside scenario, reserve gap, SVG chart, TXT/CSV/print |
| `/document-checklist/` | Purpose/stage-specific checklist, per-document statuses, next-action report, TXT/CSV/print |
| `/workflow-builder/` | Five task-based tool/verification workflows, environment-specific guidance, copy-ready prompt, TXT/print |
| `/tool-roi/` | Recurring cost, hours saved, hourly value, setup, horizon, modeled net benefit, break-even, payback and ROI |
| `/data-safety/` | Six privacy/verification controls, confirmed and unresolved statuses, action report |
| `/financing-explorer/` | Six use-of-funds categories, relevant financing structures and provider questions |

All modules generate copyable, downloadable TXT and print-ready reports. Cash Gap and Document Checklist also export CSV. Print / Save PDF invokes the browser's print dialog (choose Save as PDF). Reports may contain the numbers entered; handle exports appropriately. There is no persistence or automatic submission. The calculator uses month-end balances and separately flags an opening reserve deficit; it does not model intramonth shortages. Baseline example: $15,000, -$3,000, $27,000; $23,000 gap against $20,000 reserve. The gap is not a recommended borrowing amount.

## Funding destination and attribution

`assets/js/config.js` contains the shared destination: https://tally.so/r/mDEJB5, verified as the HTML embed in the published source article. All six tools link there, with allowlisted UTM campaign labels; no entered financial numbers or document statuses are sent. Confirm Tally captures these UTM fields before relying on attribution reporting. No tracking SDK is included. URLs in static HTML provide the same fallback destination if JS fails; update those links too if changing the form. No form submission occurs until the user navigates and submits the existing Tally form themselves.

## Embed and distribution

Every tool supports `?embed=1` for compact display. In `/embeds/`, copy a tracked standalone link, direct embed-mode URL, or height-configurable HTML iframe. Wix Blog offers external-site and HTML options; use the matching URL or snippet and set the outer element height on desktop and mobile. In Wix Groups, use the direct site-embed URL where supported, or a standalone link; test HTML separately. Email and social posts should use standalone links. Keep a standalone fallback because sandbox settings can restrict clipboard, downloads or navigation. Wix HTML wrappers may introduce a `filesusr.com` ancestor, provisionally allowed by the production policy along with the existing Distilled Funding and Wix domains. Every ancestor must be allowed; other partner domains require deliberate allowlisting. Desktop HTML iframe rendering in [WG01](https://www.distilledfunding.com/group/ai-agents-automation-lab/discussion/336caa8b-2555-441e-bdf6-9d8b0bb80392) was visually confirmed on December 24, 2026 after production commit `efa60cff3bbb9872eaf44645d1407f33822b123e`; the site owner confirmed a current Wix height limit of 1200 px. The actual wrapper origin, Wix Blog placements, mobile behavior, clipboard/downloads and exact embedded UTMs remain unverified. The Embed Library and Campaign Studio use project defaults for Wix Blog and Groups: responsive width (100%) capped at 940 px and centered, height 400–1200 px. These are not universal Wix platform limits. Narrower columns shrink to fit. Other channels retain responsive width and 400–3000 px heights; non-Wix iframe use remains subject to the existing frame policy. The optional `DF_EMBED_HEIGHT` message requires a parent listener that validates origin, source and path; it does not automatically resize Wix elements. Campaign labels and valid partner IDs in the library URL are carried into generated URLs; no tool inputs are included. Confirm Tally attribution capture separately.

Example (replace `YOUR-VERCEL-HOST` with the actual deployed hostname):

```html
<iframe src="https://YOUR-VERCEL-HOST/cash-gap/?embed=1&amp;utm_source=wix&amp;utm_medium=blog" title="Cash Gap &amp; Scenario Planner" width="100%" height="1100" loading="lazy" style="display:block;border:0;max-width:940px;margin:0 auto"></iframe>
```

## Deploy on Vercel

1. Import [the published GitHub repository](https://github.com/JFeimster/ai-funding-prep-lab) or your fork into Vercel. Use the repository root and the Other framework preset. `vercel.json` runs `npm run check && npm run build`, publishes `dist/`, and enables Git deployments from `main` only. The build requires no dependencies or environment variables.
2. Verify all six live routes, embed modes, mobile layouts and CTA links. Use the deployed URL in newsletters.

## Design and boundaries

Dark plum, amber and pale mint editorial theme derived from the published article assets. Self-hosted CSS, SVG and approved PNG; no external font or library. `assets/js/engine.js` is a pure logic module. `assets/js/app.js` renders the interfaces. `assets/js/catalog.json` is a reusable tool inventory. All access is public in this release: no simulated subscription gate or protected premium data. Wix membership and actual entitlement enforcement can be added independently after validating demand.

Educational purposes only. No approval scoring, eligibility guarantee, lender pricing estimates, document uploads or credit decisions. Check source records and actual lender requirements. Vendor examples are from the source article; verify current features, terms, privacy and pricing before purchasing. No affiliate links are inserted without verified destinations and disclosures.

## QA

`npm.cmd run check` runs engine and distribution tests and checks the six page routes and shared files. `npm.cmd run build` stages the deployable site. Manual preview is required on the actual Windows browser, Wix and deployed Vercel host. No Windows PowerShell runtime or deploy credentials are needed by the generated app. This release does not create GitHub repositories, deploy, create Wix groups, or submit Tally forms.

## v1.1 distribution update

Use /embeds/ for channel-specific links and fixed-height iframe markup. Canonical URLs, Open Graph metadata and sitemap use https://ai-funding-prep-lab.vercel.app. Original calculations and artwork are unchanged. Campaign handling is browser-side and limited to allowlisted labels; verify Tally field capture separately. If local port 8080 is occupied, set PORT to 4175 before starting.

## v1.2 Publisher and partner distribution

Visit /publisher/ for ten master graphics, fifty derivatives, tracked copy, resource widgets and ZIP kits. Run npm.cmd run build to generate the archives. Existing iframe policy and Tally destination remain unchanged. Promotional artwork is conceptual, not product screenshots.


## v1.3 Campaign Studio

The existing `/publisher/` route now includes audience-specific campaigns, asset filtering, partner campaign tags, existing PCC public ID forwarding, configurable widgets and selective ZIP exports. The six original tools retain their calculation engines and gain contextual next actions. Run `npm run check` and `npm run build` before previewing. See [distribution activation guide](docs/activation-v1.3.md). No financial input is transmitted; verify Tally attribution capture and actual Wix embedding separately.


## v1.4 Resource Library

Browse `/resources/`, `/templates/`, `/prompts/` and `/playbooks/` for 18 preparation resources. `npm run generate:resources` regenerates collection pages from the canonical resource registry. Run `npm run check` and `npm run build` before `npm start`; the build creates 78 individual downloads, four new ZIP bundles and a SHA-256 manifest while preserving both existing marketing ZIPs. See [Resource Library documentation](docs/resource-library-v1.4.md). The six tools, privacy boundaries, attribution and Wix embed standard remain unchanged.


## v1.5 Preparation Workspace

Use `/workspace/` and `/reports/` to save six preparation steps in memory and export a validated JSON package, Markdown, TXT or a print-ready report. Switching between these two views preserves the current tab session; leaving or refreshing does not. Download JSON before leaving. No automatic storage, uploads or financial data transfer. See [workspace documentation](docs/preparation-workspace-v1.5.md).


## v1.6 Developer Resource Center

Use `/developers/` and `/integrations/` for the local JavaScript SDK, TypeScript declarations, 13 JSON schemas, six operation examples, a machine-readable registry and deterministic developer ZIP. No hosted API or data transfer. Run `npm run generate:developer` after intentional contract changes. See [developer documentation](docs/developer-center-v1.6.md).


## v1.7 AI Capability Library

Use `/skills/`, `/agents/` and `/automations/` to discover six portable skills, agent instructions and human-orchestrated workflow recipes. The optional Node.js stdio MCP adapter uses the existing v1.6 SDK; no hosted service, AI calls or automatic data transfer. Run `npm run generate:ai` after intentional registry changes. See [AI capability documentation](docs/ai-capability-library-v1.7.md).


## v1.8 Business Scenario Lab

Explore `/scenarios/`, `/industries/` and `/case-studies/` for 12 fictional three-month cases with local editable comparisons, complete preparation packages, five export formats, synthetic MCP calls and a deterministic ZIP. Load original examples explicitly in the workspace; import edited JSON manually. No real customer claims or data transmission. Run `npm run generate:scenarios` after intentional registry changes. See [scenario documentation](docs/business-scenario-lab-v1.8.md).


## v1.9 Platform Optimization

Explore `/explore/`, `/start/`, `/compare/`, `/downloads/`, `/roadmap/`, `/changelog/` and `/about/`. The discovery index is derived from six existing registries. Existing calculation and workspace modules remain unchanged. Run `npm run generate:platform` to regenerate the platform pages and index after registry changes. See [platform documentation](docs/platform-optimization-v1.9.md).


## v1.10 Professional Toolkit

Four local professional pages provide broker workflows, document requests, capital-use worksheets, financing briefs and client handoff reports. See [professional toolkit documentation](docs/professional-toolkit-v1.10.md).
