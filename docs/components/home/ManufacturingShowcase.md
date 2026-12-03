# ManufacturingShowcase
Status: review
Owner: agent
Last reviewed: 2026-12-03

## Purpose
Home section after `ProcessTimeline` telling visitors Hi-Tech manufactures (not just installs):
"9 years manufacturing" + "20+ years in business" tiles and the four manufactured product types,
linking to `/manufacturing`.

## Design Decisions
- Server component; `RevealOnScroll` for entry
- Navy tile for manufacturing years, white tile for business years
- Four `ManufacturingTypeCard`s: 4 cols on `lg`, 2 on `sm`, 1 on mobile
- Product renders use `object-contain` on cream; photographs use `object-cover`

## Props / Data
- `content` — `getManufacturing()`
- `businessYears` — `company.stats.yearsInBusiness`

## Implementation Notes
- Files: `components/home/ManufacturingShowcase.tsx`, `components/manufacturing/ManufacturingTypeCard.tsx`
- Mounted in `app/(marketing)/page.tsx` between `ProcessTimeline` and `ProofChapter`

## Review Checklist
- [ ] Readable at 390px and 1280px
- [ ] Card images load (no layout shift; `sizes` set)
- [ ] CTA links to `/manufacturing`
