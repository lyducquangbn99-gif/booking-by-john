# BYJ marketing rollout — 10 December 2026 strategy

## Approved source and scope

Source: owner-authored story and approved strategy in **Brand Storytelling Basics**, chat `6b192f58-7b88-83ec-b425-553096a1ee44`, especially the brand story and customer-segmentation discussion on 10 December 2026. Execution authorized in **BYJ — Build & Execution** and the current implementation chat.

Slogan: **Every Mile. By Your Side.** BYJ / Booking by John Logistics is the customer-facing brand; John Ly is the direct contact; Ocean Trans Vietnam provides operational support.

## Website implementation

- First-time exporters: explain the documents, charges and next steps to check.
- Regular exporters: compare freight options, charge scope and timing.
- Overseas agents: a named Vietnam contact, origin coordination and clear local charges.
- Value proposition: competitive pricing, personal attention, professional execution.
- Differentiation: direct responsibility and shipment-specific options rather than lowest-price or guaranteed-transit claims.
- Reasons to believe: named contact, existing operational relationship, actual experience across sea, air, express and domestic trucking, plus an explicit case-by-case check for special cargo/customs.
- Brand story: the first-steps metaphor, customer ambitions, logistics complexity, John’s role and customer growth. Customers remain the main characters.
- Conversion: audience-specific quote entry points, visible WhatsApp alternative and a three-step explanation. Existing form, consent-based analytics and contact tracking are retained. Audience CTA positions use the existing `quote_cta_click` event.
- Localization: Vietnamese, English, Italian, Spanish and Indonesian share a typed content structure in `lib/brand-copy.ts`. The English brand slogan remains identical and is marked `lang="en"` in localized pages.
- SEO: localized home metadata and About descriptions, canonical/hreflang retained, consistent social metadata and one H1 per page. Existing service, route and editorial URLs remain intact.

## Claim controls

The owner supplied approximately 100 TEU/month (route dependent) and five years’ experience. This release does not publish numeric volume/tenure claims without supporting records. It does not invent reviews, customer logos, certifications, carrier partnerships, shipment outcomes or guaranteed prices/transit times. Future evidence must be attributable, current and consistent in all five languages.

## Exclusions and measurement

No Toolbox or Games changes. No automation schedules, editorial backlog, mail transport, analytics consent or commercial plans changed. No new paid service, database or advertising campaign.

Measure qualified enquiries and progression from enquiry to quote to booking. Clicks are intent signals, not confirmed customers. Assess conversion lift only with sufficient comparable traffic; this release makes no claim of measured uplift.

## Validation

Run lint on changed source, a production build and browser checks for all five home/About variants. Verify H1, canonical, hreflang, story, request/contact destinations, small-screen overflow and form progression with mocked submission. Do not send test enquiries to the live mailbox. Check the deployment status for the committed SHA and verify production content after deployment.
