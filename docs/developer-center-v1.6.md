# Developer Resource Center — v1.6

- `/developers/` documents six SDK wrappers and contract downloads; `/integrations/` executes local calculation, report, synthetic package and embed examples.
- `assets/js/developer-sdk.js` delegates to existing engines and re-exports the v1.5 preparation-state operations. `developer-sdk.d.ts` provides typed inputs and outputs. No hosted API or storage is introduced.
- `scripts/developer-contracts.mjs` derives enum values and applicable document status keys from the existing engine. `scripts/generate-developer.mjs` regenerates two public pages, the portable example, schemas, registry and synthetic examples. `scripts/developer-build.mjs` checks these files and assembles a deterministic ZIP in `dist/downloads/developer/` with a SHA-256 manifest.
- Use `npm run generate:developer` after an intentional contract change. `npm run check` runs the repository tests; `npm run build` retains all existing build and archive gates. For a local preview of built downloads use `PREPLAB_DIST=1` with the existing local server, or the source preview's download mapping.
- Existing financial inputs are local and session-based. The SDK and demo make no external calculation calls or financial submissions. Public attribution parameters must never contain sensitive data. Existing CSP and Wix 940 × 1200 project defaults remain unchanged.
- See `developer-kit/README.md` for portable usage and boundary details. JSON Schema validates serialized shape, not underwriting, arithmetic truth or byte size. The v1.5 runtime remains the authoritative validator.
