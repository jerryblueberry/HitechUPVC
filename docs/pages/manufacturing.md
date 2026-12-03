# Manufacturing Page
Status: review
Owner: agent
Last reviewed: 2026-12-03

## Purpose
Dedicated SEO landing page proving Hi-Tech is a uPVC manufacturer (not a reseller): 9 years of
manufacturing, product types, the factory process, and the three sites. Requested by the client
(Manish) on 2026-12-02.

## Route
`app/(marketing)/manufacturing/page.tsx`

## Data Sources
- `data/manufacturing.json` via `getManufacturing()` — copy, product types, process, FAQ, CTA
- `data/company.json` — `stats.yearsInBusiness` (20+), addresses, phones, whatsapp

## Design Decisions
- Two distinct facts: **9 years of manufacturing** (`manufacturing.json`) and **20+ years in business** (`company.stats`)
- Sections: hero + year tiles, intro, four product types (windows, doors, profiles, glass — Hi-Tech does not deal in wall panels), six process steps, three sites (with phones), FAQ, CTA
- Product cards reuse `components/manufacturing/ManufacturingTypeCard.tsx` (also used on the home section)
- Images are placeholders (existing product renders + stock). Swap `image` paths in the JSON for real factory photos — see `docs/CONTENT-CHECKLIST.md`
- Light, warm-neutral palette; server components only (reveal animation via `RevealOnScroll`)

## SEO
- Title `uPVC Manufacturer in Kathmandu, Nepal | Hi-Tech uPVC`; keywords in `manufacturing.json`
- JSON-LD `@graph`: `WebPage`, `ItemList` of `Product` (manufacturer → Organization), `FAQPage`, `BreadcrumbList`
- `app/sitemap.ts` (priority 0.85), `public/llms.txt`, main + footer nav, About services card, SEO-PLAYBOOK keyword table

## Review Checklist
- [ ] `/manufacturing` renders at 390px and 1280px
- [ ] Rich Results Test passes for FAQPage and breadcrumb
- [ ] Hitech Glass card shows +977 981-0058285; other sites show the main number
- [ ] Replace placeholder imagery with owned factory photos
