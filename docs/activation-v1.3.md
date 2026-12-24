# Funding Prep Lab v1.3 — distribution activation

The public Campaign Studio remains at `/publisher/`. It reuses the ten approved master images and fifty existing derivatives. No new image, runtime package, API key, tracking SDK or server/database is required.

## Activate a campaign

1. Select a tool or toolkit graphic, audience and channel. Set a nonpersonal campaign label; optionally enter a nonpersonal partner label. The recommended graphic can be overridden.
2. Preview the image and copy the tailored caption, tracked URL or linked-image HTML. An iframe widget can be image-led or compact, with a fixed height and approved CTA wording. Existing iframe ancestors remain restricted to self, Distilled Funding, Wix and provisionally permitted Wix HTML wrapper subdomains (`*.filesusr.com`); use linked images elsewhere. The Embed Library and Campaign Studio use responsive width (100%) capped at 940 px and centered, and heights of 400–1200 px for Wix Blog and Groups. These are project defaults, not universal Wix platform limits. Other channels retain responsive width and 400–3000 px heights subject to the existing frame policy. No further policy expansion.
3. Select one or multiple resources in the searchable gallery. Download a selective ZIP with campaign copy, link HTML, widget HTML, placement notes and the chosen format (or all formats). Full publisher and partner ZIPs remain available.
4. Distribute manually using the existing publishing and communication systems. No automation or external records are created by this release.

## Recommended initial placements

- Source article: `https://www.distilledfunding.com/post/ai-tools-for-business-funding` — place Cash Gap or Workflow Builder near the relevant section; verify iframe height and actual ancestor chain in Wix.
- Related article `https://www.distilledfunding.com/post/ai-funding-data-room` — use Document Checklist and Data Safety linked images.
- Existing Wix groups: manually identify appropriate audiences and permissions. Use compact mode, responsive width up to 940 px, height up to 1200 px and a standalone fallback. Desktop HTML iframe rendering in [WG01](https://www.distilledfunding.com/group/ai-agents-automation-lab/discussion/336caa8b-2555-441e-bdf6-9d8b0bb80392) was visually confirmed on December 24, 2026 after production commit `efa60cff3bbb9872eaf44645d1407f33822b123e`; the site owner confirmed a current Wix height limit of 1200 px. The actual wrapper origin, Wix Blog placements, mobile behavior, clipboard/downloads and exact embedded UTMs remain unverified.
- LinkedIn newsletter: Toolkit Overview with channel-specific copy and a direct tracked link. Do not modify an already published edition without approval.
- YouTube description: add the relevant tool link to the relevant video; do not treat conceptual art as actual UI.
- Partner communications: start with Document Checklist and Cash Gap, using the partner campaign package.
- StackLab: Workflow Builder links out to the existing StackLab site. Reciprocal links would need separately authorized changes to StackLab.

## Attribution boundary

The existing Partner Command Center documentation (`docs/partner-links-resources.md`, `docs/partner-attributed-lead-router.md`, `integrations/tracking-link-payload.json` in `JFeimster/partner-command-center`) specifies `partner_id` and UTM fields. The Studio supports an existing public `MS-P-YYYYMMDD-XXXXXXXX`-style ID, validated for format only; this does not verify ownership, active status, tracking-link records or commission credit. Optional partner labels are stored in `utm_term` and are not IDs. The browser forwards only allowlisted UTM labels and a format-checked public partner ID. No financial inputs or documents are included, and no PCC API is called. The existing Tally URL is unchanged. The intake owner must verify whether Tally and downstream processing capture/reconcile these fields before using them for reporting or compensation.

## QA and measurement

`npm run check` runs the original tests plus v1.3 campaign, attribution and archive tests. `npm run build` creates `dist/`, generates the existing archives and validates all sixty images, both archive CRCs, source routes and metadata. Vercel's build invokes the check gate. `release.json` in the built output identifies the version and Vercel Git SHA when available. For local preview, build before `npm start` to see current full kits. Set `PREPLAB_DIST=1` to serve the built output. WG01 desktop rendering was visually verified; other Wix placements, mobile, clipboard/download permissions and Tally field capture require separate live verification. No new analytics vendor is installed. Use existing analytics and intake reporting to measure campaign visits, report exports, download engagement, funding CTA clicks and completed applications; confirm event availability before reporting metrics.
