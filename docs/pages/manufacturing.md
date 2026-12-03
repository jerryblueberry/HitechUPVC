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
- Hero is a clean product stage (casement render, `object-contain` on cream) — the earlier arc-welding stock photo was misleading for uPVC (fusion welding has no sparks) and was removed
- "How it is made" section (`build` in JSON): two tracks — uPVC frame (7 steps) and glass (6 steps) — each with numbered step cards; sticky heading + diagram on `lg`
- Diagrams are inline SVG, no image requests: `ProfileDiagram` (multi-chamber frame cross-section with numbered legend) and `components/products/GlassDiagram.tsx` (toughened / laminated / double-glazed / frosted; also used on `/products/glass` cards). Titled `role="img"` where standalone, `aria-hidden` where text sits beside them
- Remaining images are placeholders (product renders + stock). Swap for real factory photos — see `docs/CONTENT-CHECKLIST.md`
- Step copy describes the standard industry process; confirm with the client which steps happen in-house (e.g. glass toughening/laminating vs bought-in) before launch
- Light, warm-neutral palette; server components only (reveal animation via `RevealOnScroll`)

## SEO
- Title `uPVC Manufacturer in Kathmandu, Nepal | Hi-Tech uPVC`; keywords in `manufacturing.json`
- JSON-LD `@graph`: `WebPage`, `ItemList` of `Product` (manufacturer → Organization), `HowTo` (uPVC and glass, one per track), `FAQPage`, `BreadcrumbList`
- `app/sitemap.ts` (priority 0.85), `public/llms.txt`, main + footer nav, About services card, SEO-PLAYBOOK keyword table

## Review Checklist
- [ ] `/manufacturing` renders at 390px and 1280px
- [ ] Rich Results Test passes for FAQPage and breadcrumb
- [ ] Hitech Glass card shows +977 981-0058285; other sites show the main number
- [ ] Client confirms the process steps and which glass operations are in-house
- [ ] Replace placeholder imagery with owned factory photos
