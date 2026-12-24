# AI Funding Prep Lab v1.6 developer kit

The public SDK wraps the existing local preparation engine. It is not an HTTP API, an MCP server, a lender decision engine or a promise of cross-origin module imports. No calculation makes a network request, stores data, uploads files or requires credentials. Use synthetic or authorized redacted inputs.

## Run the examples

Extract the complete ZIP (preserve paths). Node 20+ is sufficient. From the extracted root run `node developer-kit/examples/run.mjs`. For the browser demo, serve the extracted root with an existing local HTTP server, then open `/developer-kit/examples/index.html` (ES modules require HTTP rather than file://). No package install is required. For TypeScript consumers, import `assets/js/developer-sdk.js`; adjacent `developer-sdk.d.ts` describes the API. With an existing TypeScript compiler, run `tsc --noEmit --strict --target ES2022 --module NodeNext --moduleResolution NodeNext developer-kit/examples/typed.ts`.

## Calculation operations

| Tool ID | Named wrapper | Input | Output |
|---|---|---|---|
| cash-gap | cashGap | opening, reserve, 1–12 months of inflows/outflows, receipts/costs changes | baseline and scenario cash plans |
| document-checklist | documents | purpose, age, states keyed by applicable document IDs | document statuses and actions |
| workflow-builder | workflow | workflow, mode | task, tools, steps, prompt, environment |
| tool-roi | roi | cost, hours, rate, setup, integer months | time value, costs, payback and ROI (nullable ratios) |
| data-safety | dataSafety | states keyed by known controls | control results and confirmed/unresolved counts |
| financing-explorer | financing | purpose, timing | timing and financing research questions |

Use `calculate(toolId, input)` or the named wrappers. Every operation validates the exact workspace input fields using `validateStep` before delegating to the canonical engine. Numbers must be finite and within documented bounds; the SDK rejects non-finite ROI results caused by extreme magnitudes; currency is USD for existing report formatting. Data safety is not permission to share information. A cash reserve gap is not a suggested loan amount. ROI is modeled time value, not guaranteed savings. Financing structures are research categories, not offers or recommendations.

## Package contract

`emptyPackage()` creates a schemaVersion 1 object with six null steps. `saveStep(package, toolId, input)` returns a new validated package; `clearStep` returns a new package with a null step. `validatePackage`, `parsePackage`, `packageJSON`, `completedCount`, `reportSections`, `reportText` are existing v1.5 operations re-exported unchanged. `parsePackage` accepts at most 64 KiB UTF-8 JSON. Import only known fields; computed results are never accepted as input. `demoPackage()` returns explicitly synthetic data. Reports label incomplete sections and synthetic provenance. Keep exports private. No persistent storage or transfer occurs automatically.

## Schemas and types

`schemas/` contains 12 per-operation schemas (input/output) and the preparation package schema, in JSON Schema draft 2020-12. Document status keys are conditioned on purpose and stage. TypeScript declarations describe the shape but cannot enforce every numeric bound or conditional status key; runtime validation remains authoritative. JSON Schema checks shape and constraints, not arithmetic correctness, exact calculated relationships or serialized byte length. Do not treat output shape validation as proof of financial accuracy.

## Embed integration

`embedSnippet(toolId, channel, height, URLSearchParams)` returns `{url,html}` using the existing tracked URL and iframe generators. For Wix Blog and Groups, project defaults are 100% width capped at 940px and height capped at 1200px, centered. Other channels use existing responsive width and 400–3000px height. The existing frame-ancestor policy still applies: external domains should use standalone links unless already allowed. These are project defaults, not universal Wix limits. Do not insert generated HTML into untrusted contexts or put financial values, personal identifiers or secrets into campaign labels. Use only authorized public partner IDs. Actual host iframe sandbox, clipboard, downloads and Tally capture require placement-specific verification.

## Reuse boundaries

Keep `engine.js`, `preparation-state.js`, `distribution.js`, `config.js` and `developer-sdk.js` together. Do not duplicate calculation logic. Run the same-origin demo or self-host the provided files under the applicable repository license/permission; the kit does not grant additional rights. No new service, API key or paid integration is needed. See the published preparation library and developer center at https://ai-funding-prep-lab.vercel.app/developers/.
