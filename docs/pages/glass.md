# Glass (`/products/glass`)
Status: review
Owner: agent
Last reviewed: 2026-12-03

## Purpose
Glass is a product line alongside windows and doors. Static (no 3D) page for Hitech Glass (Lambagar): glass types, where it is made, FAQ, quote CTA.

## Design Decisions
- Same visual language as `/manufacturing`: hero copy + photo, white cards, FAQ accordion, `CTASection`
- Four types, matching the quote builder's Glass field: double glazed, toughened, laminated, frosted / privacy
- Hitech Glass card shows the glass number (+977 981-0058285) from `company.contact.addresses[].phone`; main number stays first sitewide
- Hero image is a placeholder stock photo (`/images/stock/modern-interior.webp`) until real Hitech Glass photos exist
- Product line tiles (home showcase, `/products`, mega menu "Glass" column, footer) come from `PRODUCT_LINES` / `navigation.json`

## Props / Data
- `data/glass.json` → `getGlass()` → `GlassContent` (`lib/types.ts`)
- `company` for the address/phone card

## Implementation Notes
- Files: `app/(marketing)/products/glass/page.tsx` (metadata + JSON-LD CollectionPage/ItemList/FAQPage/Breadcrumb), `components/products/GlassView.tsx`
- FAQ column links to the glass buying guide (`glass.json → guide`)
- Sitemap, llms.txt, SEO-PLAYBOOK, About "Glass processing" card and Manufacturing "Processed glass" card link here

## Review Checklist
- [ ] Readable at 390px and 1280px
- [ ] Glass tile appears on home, `/products`, `/why-upvc` showcase, mega menu
- [ ] Glass numbers/claims confirmed by client (types listed, phone)
