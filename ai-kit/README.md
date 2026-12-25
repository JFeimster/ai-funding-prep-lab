# Funding Prep Lab AI Capability Kit v1.7

Six portable preparation skills, six specialized agent instruction sets, six YAML process recipes, six MCP tool definitions, the local SDK and its original schemas. No hosted calculation endpoint, plugin registration, AI API key, dependency installation or financial-data upload.

## Choose an integration

1. Read `ai-kit/AGENTS.md` and `ai-kit/registry.json` from the extracted archive root.
2. Install an individual skill in a host that supports Agent Skills by copying its skill directory (containing `SKILL.md` and `references/`) to that host's documented skill location. Compatibility and automatic skill discovery depend on the host; a Markdown file alone does not grant tool access.
3. Use agent MD/TXT/JSON instructions as user-reviewed context. YAML workflows describe operator steps, not executable n8n/Make/GitHub Actions workflows.
4. For local JavaScript integration import `calculate` from `assets/js/developer-sdk.js` and pass one of the six tool IDs plus the matching input. See `developer-kit/capabilities.json`, `developer-kit/schemas/` and `developer-kit/examples/synthetic.json`.
5. For compatible local MCP hosts, use the optional reference adapter below. It is not required for the public website or the SDK.

## Local MCP reference adapter

Prerequisite: Node.js 20+ and a host supporting local stdio MCP with the 2025-11-25 (or 2025-06-18) handshake. This limited adapter is intentionally pinned to those protocol revisions; it does not claim compatibility with every host or the newer stateless protocol lifecycle. No HTTP server, remote MCP endpoint, sampling, elicitation, resource server or arbitrary shell execution.

Extract the whole kit, open a terminal at the extracted root and run:

```sh
node ai-kit/mcp/smoke.mjs
```

This launches a child process, performs initialization, lists all six tools, runs synthetic calls and checks rejection behavior. For a host that accepts a local stdio command configuration, set command to `node` (or the absolute Node executable) and args to the absolute extracted `ai-kit/mcp/server.mjs` path. See `ai-kit/mcp/client-example.json` for an illustrative shape; actual configuration keys and file locations vary. Do not paste JSON into a host that expects a different configuration format. Launching `node ai-kit/mcp/server.mjs` directly reads one JSON-RPC message per line from stdin and writes JSON-RPC only to stdout. Close stdin to exit. The adapter performs no network requests and never writes calculation inputs to disk.

Example request sequence (each object on its own line):

```json
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"local-test","version":"1.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"prep_financing_explorer","arguments":{"purpose":"equipment","timing":"planned"}}}
```

Each successful call returns text and structured content shaped as `{ "result": ... }`, including when the original SDK result is an array. The output schema wraps the original v1.6 output contract. Validation errors return a tool error without echoing supplied values. Runtime validation is authoritative for finite numbers and semantic constraints. Requests are limited to 64 KiB. Use synthetic data to test. A host may transmit or retain arguments and results even though the adapter is local. Confirm consent, host policies and data minimization before using any real data.

Protocol references: https://modelcontextprotocol.io/specification/2025-11-25/basic/transports and https://modelcontextprotocol.io/specification/2025-11-25/server/tools .

Educational preparation only. No credit decisions, approval predictions, product recommendations, compliance certification, external changes or funding submissions.
