# AI Funding Prep Lab — Partner Marketing Kit Distribution

**Release:** v1.3 | **Prepared:** December 24, 2026 | **Status:** ready for manual distribution; nothing sent or published.

## 1. Distribution decision

Lead with the Document Checklist and Cash Gap Planner. These solve recognizable client problems without asking a partner to learn a new operating system. Offer the full kit to partners who want to distribute regularly. Use the existing Campaign Studio, not a new dashboard or asset library.

- [Campaign Studio](https://ai-funding-prep-lab.vercel.app/publisher/)
- [Full Partner Marketing Kit ZIP](https://ai-funding-prep-lab.vercel.app/assets/distribution/partner.zip)
- [All six tools](https://ai-funding-prep-lab.vercel.app/)
- [Embed library](https://ai-funding-prep-lab.vercel.app/embeds/)
- [Release activation documentation](https://github.com/JFeimster/ai-funding-prep-lab/blob/main/docs/activation-v1.3.md)

## 2. Priority and placement

| ID | Priority | Audience / channel | Placement | Asset | Action |
|---|---|---|---|---|---|
| PM01 | P0 | Active funding partners | Direct email to opted-in existing partner contacts | 10 Partner Kit | Download kit; select first tool |
| PM02 | P0 | Newly activated partners | Existing welcome email or activation checklist, after account access | 10 Partner Kit | Open Campaign Studio and create first link |
| PM03 | P1 | Partner Command Center | Existing dashboard resources page, funding preparation / marketing resources | 10 Partner Kit | Open Studio; download full ZIP |
| PM04 | P1 | Brokers and agents | Existing broker enablement or training materials; before client document collection | 02 Document Checklist | Share checklist with appropriate clients |
| PM05 | P1 | Consultants/accountants/advisors | Direct relationship-based email and existing resource lists | 01 Cash Gap or 02 Checklist | Share a relevant educational tool |
| PM06 | P1 | Partner websites and email newsletters | Resource page, financing preparation guide, client newsletter | 08 Toolkit Overview or individual tool | Linked image to partner-tagged tool |
| PM07 | P2 | Funding Agency Blueprint | Existing workflow/broker resource section | 03 Workflow Builder | Explore repeatable funding-prep workflows |
| PM08 | P0 | Intake owner | Existing attribution workflow | No graphic | Verify link continuity and downstream capture before claiming credit |

Partner Command Center repository inspection confirms existing pages at `app/dashboard/resources/page.tsx`, `app/dashboard/onboarding/page.tsx`, and `app/dashboard/links/page.tsx`. Use these existing destinations rather than creating new ones. Exact deployed URL, current content and insertion position have not been verified; placements are recommendations, not completed edits. Funding Agency Blueprint is a secondary editorial placement, not a prerequisite. Do not use the borrower portal as a partner marketing dashboard. No changes to any resource are authorized by this package.

## 3. Campaign links — ready to use

These are generic distribution links, not credited partner referrals. The campaign names below are selected for this launch. The `utm_content` identifies the resource. Use the launch email link for the initial communication and the onboarding link in the welcome workflow.

| Destination | Link |
|---|---|
| Launch email: Campaign Studio | https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=moonshine-partners&utm_medium=email&utm_campaign=partner-kit-launch&utm_content=partner-kit |
| Onboarding: Campaign Studio | https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=partner-onboarding&utm_medium=resource&utm_campaign=partner-kit-launch&utm_content=partner-kit |
| Partner dashboard resource | https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=partner-command-center&utm_medium=resource&utm_campaign=partner-kit-launch&utm_content=partner-kit |
| Full kit ZIP (direct file) | https://ai-funding-prep-lab.vercel.app/assets/distribution/partner.zip |
| Client-facing toolkit | https://ai-funding-prep-lab.vercel.app/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=toolkit-overview |
| Cash Gap | https://ai-funding-prep-lab.vercel.app/cash-gap/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=cash-gap |
| Document Checklist | https://ai-funding-prep-lab.vercel.app/document-checklist/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=document-checklist |
| Workflow Builder | https://ai-funding-prep-lab.vercel.app/workflow-builder/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=workflow-builder |
| Subscription ROI | https://ai-funding-prep-lab.vercel.app/tool-roi/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=tool-roi |
| Data Safety | https://ai-funding-prep-lab.vercel.app/data-safety/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=data-safety |
| Financing Explorer | https://ai-funding-prep-lab.vercel.app/financing-explorer/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=financing-explorer |
| FAB companion | https://ai-funding-prep-lab.vercel.app/workflow-builder/?utm_source=funding-agency-blueprint&utm_medium=editorial&utm_campaign=partner-kit-launch&utm_content=workflow-builder |

A tagged ZIP URL is not proof of download analytics. No new event tracking was installed. Prefer Studio links as the main partner-facing CTA, with the direct ZIP as a secondary convenience.

### Partner-specific attribution instructions

1. Open Campaign Studio; choose the relevant tool, audience and Partner channel.
2. Use campaign label `partner-kit-launch` (or a stable nonpersonal campaign name for the partner's own initiative).
3. Enter the partner's existing public partner ID only if one is assigned and known. The v1.3 source accepts `^MS-P-\d{8}-[A-Z0-9]{6,32}$`. Do not invent IDs or put personal details in tags.
4. Optional partner label is `utm_term`; it is not an authenticated ID. Copy the generated link. For a manually constructed URL, append `&partner_id=` followed by the actual validated ID; do not send literal placeholders.
5. Open the generated URL, complete a synthetic educational scenario if needed, inspect the funding CTA target without submitting. Check that allowed UTM parameters and the assigned ID remain present. The current destination is `https://tally.so/r/mDEJB5`.
6. Confirm actual Tally field capture and downstream reconciliation with the intake owner before using these links for commission or performance reporting. No submission is necessary for checking URL continuity. An authorized synthetic end-to-end capture test is a separate task.

The browser forwards allowed campaign labels and format-checked public IDs. It does not authenticate partner ownership, register a tracking link in Partner Command Center, submit an application or verify commissions. No financial inputs should be included in campaign URLs. Partners should use the existing approved referral process where verified attribution is required.

## 4. Ready-to-send partner emails

### PM01-A — Launch email (active partners)

**Subject:** New partner resource: six free tools your clients can actually use

**Preheader:** Ready-to-share graphics, client preparation tools and campaign links.

You don't need another sales pitch. You need something useful to put in front of business owners before they apply for funding.

We've built the AI Funding Prep Lab: six free interactive tools for organizing documents, modeling cash gaps, exploring financing structures, building AI workflows, evaluating software costs and reviewing financial-data safety.

The Partner Marketing Kit includes promotional artwork, ready-to-use copy and tools for creating your own campaign links. Start with the Document Checklist or Cash Gap Planner. Both give you a useful reason to reconnect with a client without immediately asking them to apply.

**Open Campaign Studio:** https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=moonshine-partners&utm_medium=email&utm_campaign=partner-kit-launch&utm_content=partner-kit

**Download the full kit:** https://ai-funding-prep-lab.vercel.app/assets/distribution/partner.zip

Use your existing assigned partner ID when building links. These tools are educational, not lending decisions, and referral credit remains subject to our existing partner process.

Jason Feimster | Moonshine Capital

**Graphic:** 10 Partner Kit social PNG. **Primary CTA:** Get the Partner Marketing Kit. **Send:** existing opted-in partner list only; use the established email sender and unsubscribe mechanism where required.

### PM01-B — Follow-up (suggested 4–7 business days after launch)

**Subject:** Start with these two tools

If you haven't opened the Funding Prep Lab yet, don't try to market all six tools at once.

Start with the Document Checklist for clients who need to get organized, or the Cash Gap Planner for clients who aren't sure how much capital they actually need.

Choose the tool in Campaign Studio, select your audience, add your assigned partner ID if you have one, and copy the caption and link. You can download just the artwork you need instead of the entire kit.

https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=moonshine-partners&utm_medium=email&utm_campaign=partner-kit-launch&utm_content=partner-kit

Which client problem do you run into most often: incomplete documents or uncertainty about how much funding is needed?

Jason | Moonshine Capital

**Send:** only to appropriate existing partners; exclude opt-outs and anyone who has already responded where possible. No automated sequence is created.

### PM02 — Welcome email insertion

**Heading:** Your first ready-to-share client resource

As part of your partner toolkit, you have access to six free Funding Prep Lab tools and their promotional assets. Start by creating a Document Checklist or Cash Gap Planner campaign. Choose your audience, add your existing public partner ID if assigned, and copy the link and promotional copy. You can share a useful resource with clients before beginning a funding conversation.

**Button:** Build Your First Campaign

**Destination:** https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=partner-onboarding&utm_medium=resource&utm_campaign=partner-kit-launch&utm_content=partner-kit

**Secondary text link:** Download all partner marketing assets — https://ai-funding-prep-lab.vercel.app/assets/distribution/partner.zip

**Placement:** after partner account access and approved referral instructions; do not replace training, compliance or assigned referral links.

### PM05 — Advisor / referral relationship email

**Subject:** A practical resource for clients preparing for business financing

I've put together a free set of business funding preparation tools that you may find useful with clients. The document checklist helps identify missing records, while the cash gap planner lets an owner model cash needs and downside scenarios using their own assumptions.

These are educational resources, not approval engines. They can help make a subsequent financing conversation more productive without asking you to recommend a lender or handle sensitive documents in the tool.

Explore the toolkit: https://ai-funding-prep-lab.vercel.app/?utm_source=advisor-outreach&utm_medium=email&utm_campaign=partner-kit-launch&utm_content=toolkit-overview

If you want to share the resources regularly, the existing Partner Marketing Kit includes graphics and copy: https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=advisor-outreach&utm_medium=email&utm_campaign=partner-kit-launch&utm_content=partner-kit

Jason Feimster | Moonshine Capital

**Graphic:** 08 Toolkit Overview. Use for relevant established relationships only. Do not imply a formal partnership or compensation agreement exists.

## 5. Partner announcements and resource cards

### PM03 — Partner dashboard card

**Title:** AI Funding Prep Lab — Partner Marketing Kit

**Description:** Give clients practical funding preparation resources before they apply. Access six free tools, campaign-ready graphics, tailored promotional copy and shareable links. Start with document readiness or cash-flow planning.

**Primary CTA:** Open Campaign Studio

**URL:** https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=partner-command-center&utm_medium=resource&utm_campaign=partner-kit-launch&utm_content=partner-kit

**Secondary CTA:** Download Partner Kit — https://ai-funding-prep-lab.vercel.app/assets/distribution/partner.zip

**Image:** 10 Partner Kit thumbnail. **Disclosure:** Educational tools; no financing approval or verified commission tracking is implied.

### PM04 — Broker training / enablement announcement

**Title:** Stop collecting incomplete funding packets

Before a client starts sending random screenshots, give them a structured preparation checklist. The Funding Prep Lab helps owners identify available, missing and unreviewed documents. Combine that with a cash-gap scenario to make the funding conversation about actual business needs—not a number pulled out of thin air.

Start with the checklist: https://ai-funding-prep-lab.vercel.app/document-checklist/?utm_source=broker-enablement&utm_medium=resource&utm_campaign=partner-kit-launch&utm_content=document-checklist

**CTA:** Prepare the Client's Funding Checklist. **Graphic:** 02 Document Checklist. Keep the existing approved document submission channel; do not request documents through the Lab.

### Private partner announcement (manual post, not public group campaign)

**Title:** New partner toolkit: six resources you can share today

The AI Funding Prep Lab is now available to use with your clients. Instead of sending another generic funding pitch, share something that helps them understand their cash needs, organize documents or explore financing categories. The Partner Marketing Kit has the graphics, captions and campaign links ready to go. Start with one tool, one audience and one relevant client conversation.

Open the Studio: https://ai-funding-prep-lab.vercel.app/publisher/?utm_source=partner-community&utm_medium=announcement&utm_campaign=partner-kit-launch&utm_content=partner-kit

**Graphic:** 10 Partner Kit. Only post in an existing authorized partner channel after confirming audience and permissions. The separate LinkedIn/Wix Groups campaign remains queued.

### PM07 — FAB resource card

**Title:** Build a Funding Preparation Workflow

Turn a recurring broker task into a repeatable AI-assisted process: choose a task, get a suggested tool stack, verification steps and a reusable prompt. Use human review before relying on outputs.

**CTA:** Build a Workflow — https://ai-funding-prep-lab.vercel.app/workflow-builder/?utm_source=funding-agency-blueprint&utm_medium=editorial&utm_campaign=partner-kit-launch&utm_content=workflow-builder

**Graphic:** 03 Workflow Builder. Place in an existing relevant broker workflow resource, subject to editorial review; do not add a new site or rewrite existing issues.

## 6. Partner-to-client copy bank

Use the generic links below immediately for educational sharing; replace with actual Studio-generated partner links where appropriate. Add a clear referral/compensation disclosure if applicable, using the approved partner terms and applicable rules.

| Tool | Ready-to-paste caption | CTA |
|---|---|---|
| Cash Gap | What happens if sales slow down while expenses keep moving? Model a base case and downside scenario before deciding how much working capital you may need. Educational estimates, not a funding offer. | Model Your Cash Gap |
| Document Checklist | Before you apply, know what documents you have, what is missing and what still needs review. Build a practical checklist without uploading bank statements here. | Build Your Document Checklist |
| Workflow Builder | Turn a recurring funding preparation task into a repeatable AI-assisted workflow with a tool stack, verification steps and a reusable prompt. Review the output before using it. | Build Your AI Workflow |
| Subscription ROI | Is another AI subscription worth paying for? Compare costs with your own measured time savings and labor-value assumptions. Results depend on your inputs. | Estimate Your Tool ROI |
| Data Safety | Before sharing financial data with an AI tool, review permissions, retention, privacy and source-verification practices. This is a preparation checklist, not a security certification. | Review Your Data Safety |
| Financing Explorer | Start with the purpose of the capital, not the lender's name. Explore financing categories and prepare questions before comparing actual offers. No eligibility or approval determination. | Explore Financing Structures |

### Client email — document preparation

**Subject:** A checklist before we discuss financing

To make our next funding conversation more productive, start with this free document checklist. Mark what is available, missing or unreviewed. You don't need to upload your financial records to use it.

https://ai-funding-prep-lab.vercel.app/document-checklist/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=document-checklist

When we speak, we can review what remains and the appropriate secure submission process. The checklist is educational and does not determine approval.

### Client email — cash needs

**Subject:** How much capital would actually help?

Before choosing a funding amount, run your own cash assumptions through this free scenario planner. Compare a base case with a downside scenario and identify possible reserve shortfalls.

https://ai-funding-prep-lab.vercel.app/cash-gap/?utm_source=partner&utm_medium=referral&utm_campaign=partner-kit-launch&utm_content=cash-gap

Use the estimates to prepare for our conversation, not as a guarantee of future cash flow or financing.

### Partner newsletter insertion

**Heading:** Free tools to prepare for your next funding conversation

From identifying missing documents to modeling cash needs and comparing financing categories, the AI Funding Prep Lab offers six practical browser-based tools. Pick the one that matches the problem you're working on today. The tools are educational and do not approve financing.

**CTA:** Explore the Free Toolkit — https://ai-funding-prep-lab.vercel.app/?utm_source=partner&utm_medium=newsletter&utm_campaign=partner-kit-launch&utm_content=toolkit-overview

## 7. Existing artwork and placement formats

All paths below are existing v1.3 registry entries. Base: `https://ai-funding-prep-lab.vercel.app/assets/promotional/`. Each master has five derivatives under `derivatives/`: append `-og.png`, `-square.webp`, `-portrait.webp`, `-thumb.webp` or `-social.png` to the master stem (remove `.webp`). Use social PNG in email when compatibility matters; thumbnail for dashboard cards; master WebP for web; square/portrait for compatible social placements. Conceptual illustrations, not screenshots.

| Asset | Master filename | Recommended alt text |
|---|---|---|
| 01 | 01-funding-prep-lab-cash-gap-16x9.webp | Conceptual illustration of cash-flow scenario planning |
| 02 | 02-funding-prep-lab-document-checklist-16x9.webp | Conceptual illustration of a funding document checklist |
| 03 | 03-funding-prep-lab-workflow-builder-16x9.webp | Conceptual illustration of an AI funding preparation workflow |
| 04 | 04-funding-prep-lab-tool-roi-16x9.webp | Conceptual illustration of AI subscription cost and time savings |
| 05 | 05-funding-prep-lab-data-safety-16x9.webp | Conceptual illustration of financial data safety review |
| 06 | 06-funding-prep-lab-financing-explorer-16x9.webp | Conceptual illustration of financing category exploration |
| 07 | 07-funding-prep-lab-master-cover-16x9.webp | AI Funding Prep Lab collection cover |
| 08 | 08-funding-prep-lab-toolkit-overview-16x9.webp | Overview of the six AI Funding Prep Lab tools |
| 09 | 09-funding-prep-lab-publisher-kit-16x9.webp | Publisher distribution kit conceptual artwork |
| 10 | 10-funding-prep-lab-partner-kit-16x9.webp | Partner marketing kit conceptual artwork |

### Copy-ready linked image for a partner website or newsletter

```html
<a href="https://ai-funding-prep-lab.vercel.app/document-checklist/?utm_source=partner&amp;utm_medium=referral&amp;utm_campaign=partner-kit-launch&amp;utm_content=document-checklist">
  <img src="https://ai-funding-prep-lab.vercel.app/assets/promotional/02-funding-prep-lab-document-checklist-16x9.webp" alt="Conceptual illustration of a funding document checklist" width="1200" style="max-width:100%;height:auto;border:0;display:block;">
</a>
<p>Build a free funding document checklist. Educational only; no approval determination.</p>
```

Use the Studio to personalize the destination and regenerate HTML. For email builders that strip HTML, upload the existing social PNG from the kit, set the image hyperlink to the tracked destination and add descriptive alt text plus a plain-text link. Do not rely on images alone.

### Optional resource widget — approved Wix/Distilled Funding domains only

```html
<iframe src="https://ai-funding-prep-lab.vercel.app/resources/document-checklist/?utm_source=partner&amp;utm_medium=referral&amp;utm_campaign=partner-kit-launch&amp;utm_content=document-checklist" title="Lender-Ready Document Checklist resource" width="100%" height="650" loading="lazy" style="border:0;max-width:100%"></iframe>
<p><a href="https://ai-funding-prep-lab.vercel.app/document-checklist/?utm_source=partner&amp;utm_medium=referral&amp;utm_campaign=partner-kit-launch&amp;utm_content=document-checklist">Open the free checklist</a></p>
```

This is a resource card, not the full calculator. For full interactive embeds use the existing Embed Library or Wix integration guide. For Wix Blog and Groups, both generators use project defaults of responsive width (100%) capped at 940 px and centered, and height up to 1200 px; these are not universal platform limits. The generic partner example above retains responsive width without the Wix-specific cap. Existing frame-ancestor policy permits the Lab itself, Distilled Funding and supported Wix domains; arbitrary partner domains must use linked images or plain links. Test actual Wix ancestor chain and mobile height. Do not weaken CSP. Use external links in email and groups rather than iframes.

## 8. Manual execution sequence and measurement

1. Confirm recipients, permissions, existing partner status and approved sender. Send the initial email to the relevant existing segment, not an indiscriminate contact list.
2. Provide the kit in existing partner onboarding and resource placements after manual review. No infrastructure or additional gallery needed.
3. Encourage partners to start with one tool, one audience and one campaign. Select 01 and 02 in Studio for a smaller ZIP; use all formats only when needed.
4. Test the copied link and archive; check artwork, copy, CTA destination and attribution. Use existing assigned IDs only.
5. Follow up after 4–7 business days where appropriate. Offer help choosing the right resource rather than pushing an application.
6. Review available metrics using existing analytics and intake reports: campaign visits, downloads if observable, funding CTA clicks if observable, completed inquiries and verified partner-attributed outcomes. Do not infer missing events or credit from UTM values alone.
7. Keep public LinkedIn and Wix Groups distribution as the next separate task. No posts or emails are sent by this guide.

### Definition of done

- [ ] Launch email reviewed and manually sent to appropriate partners.
- [ ] Onboarding resource placed and tested in the existing workflow.
- [ ] Partner resource placement reviewed and approved; link tested.
- [ ] Broker and advisor copy distributed only to relevant audiences.
- [ ] At least one real assigned public partner ID link checked without transmitting financial information.
- [ ] Download and linked card verified on desktop and mobile.
- [ ] Downstream capture/reconciliation verified or explicitly marked unverified.
- [ ] Existing to-do page updated manually; no duplicate tracker.

## 9. Sources and limitations

Read-only source review: `JFeimster/ai-funding-prep-lab` main, `docs/activation-v1.3.md`, `assets/js/publisher-registry.json`, `assets/js/distribution.js`; prior confirmed production release `058215801eb8f1fba0176b28de71b216f18c2f89`; Partner Command Center main tree and previously retrieved `docs/partner-links-resources.md`, `docs/partner-attributed-lead-router.md`, `integrations/tracking-link-payload.json`. Existing kit and registry are source of truth; no new art. Public rendering, actual partner dashboard placement, audience permissions, recipient list and Tally capture not reverified in this pass. No external systems modified; no messages sent; no paid services or new development initiated. Campaign names, placement priorities, CTA wording and suggested follow-up timing are editorial recommendations, not previously approved operational commitments.
