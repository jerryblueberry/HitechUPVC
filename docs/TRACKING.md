# Project Tracking

Single source for backlog, in-progress, review, and done. Update on every task.

---

## Backlog

### Foundation
- [ ] Add build-time Zod validation in getData.ts

### Products
- [ ] SpecTable, ColorSwatchPicker, OpeningTypeTabs (detail page currently uses an inline spec list)
- [ ] Sticky quote CTA bar
- [ ] Carry configurator selections into the quote form

### Other Pages
- [x] Gallery page — Apple-style grid/masonry, collection filters, Cloudinary-ready `projects.json`
- [x] About page — live (see docs/pages/about.md)
- [ ] Get Quote multi-step form (coming-soon placeholder live)

### Polish
- [x] Scroll progress bar
- [ ] Floating WhatsApp button
- [ ] Accessibility pass (focus states audit)
- [ ] Performance pass (next/image sizes, Lighthouse)
- [x] SEO metadata — Open Graph, Twitter, sitemap, robots, Organization JSON-LD + Instagram sameAs
- [x] SEO / AI visibility pass — LocalBusiness schema, Product JSON-LD, llms.txt, Kathmandu/Pokhara landings (see SEO-PLAYBOOK.md)

### Content (see CONTENT-CHECKLIST.md)
- [x] Placeholder web images (Unsplash) wired via lib/images.ts
- [ ] Replace with owned product photography before launch
- [ ] Final copy review

---

## In Progress

_(none)_

---

## Review

- [ ] Manufacturing page — clean product hero, "How it is made" (uPVC + glass step-by-step), inline SVG profile/glass diagrams, HowTo JSON-LD, two new manufacturing guides, glass diagrams on `/products/glass`
- [ ] SEO pass for glass — new guide `/guides/toughened-laminated-double-glazed-glass-nepal`, glass keywords (core, service areas, Organization schema, llms.txt), sitemap with truthful `lastModified` (`CONTENT_UPDATED`), image entries, and guide link on `/products/glass`
- [ ] Glass as a product line — `/products/glass` page (`data/glass.json`, `GlassView`), third tile on home showcase / `/products` / why-upvc, "Glass" mega-menu column and footer link, sitemap, llms.txt, JSON-LD
- [ ] Wall panels removed site-wide — Hi-Tech does not deal in wall panels: deleted `/products/panels` routes, `panels.json`, the panel 3D viewer, quote-builder Panels option, nav/sitemap/schema/llms.txt/SEO copy; manufacturing section is now four product lines
- [ ] Manufacturing — home `ManufacturingShowcase` section + dedicated `/manufacturing` page (9 years manufacturing, product types, process, FAQ JSON-LD, sitemap, llms.txt, nav)
- [ ] Phones — +977 985-1033536 is the primary number (header, mobile nav, contact, JSON-LD); Hitech Glass shows +977 981-0058285 via optional `address.phone`
- [ ] ScrollDoorSequence — snap-to-step on re-entry so scroll-back from footer is not laggy
- [ ] ScrollDoorSequence — fix intermittent blank/stuck canvas that needed a refresh (frameloop `never` race + progressRef sync)

Real-time 3D (ADR 006) — awaiting sign-off:

- [x] `lib/upvc3d.ts` — parametric model specs, finishes, hardware, glazing
- [x] `components/three/` — geometry, materials, hardware, opening rigs, stage, camera fit
- [x] CC0 Poly Haven studio HDRI in `public/hdri/`
- [x] ScrollDoorSequence — pinned scroll-driven door sequence (Apple-smooth progress, device-adaptive)
- [x] OpeningTypesExplainer — now a real 3D viewer, single WebGL context
- [x] UpvcConfigurator — live finish / hardware / glazing / opening
- [x] Product detail routes for windows and doors
- [x] DoorwayIntro — 3D French-door page-load intro (replaces HeroCurtainIntro, which is deleted)
- [x] USPStrip — Apple-style spec cards matching the hero (white cards, line icons, display figures)
- [x] ProductCategoryShowcase — live 3D tiles (casement, french, fluted woodgrain slat wall); header CTA “Explore our products”
- [x] 3D performance pass — on-demand rendering, lazy canvas creation, async shader compile + fade-in, context-loss fallback, touch-device glass downgrade (see `docs/components/three/README.md`)
- [x] Category listings — `/products/windows`, `/products/doors` (hero 3D + locked grid); home showcase and mega menu now resolve
- [x] Hero — Apple-style 3D product carousel: copy left, live 3D unit right, 5 slides (replaces HeroCarousel on home); header always dark-on-light
- [x] Header WhatsApp — icon in desktop nav and next to the mobile menu; opens +977 981-0058285 via `wa.me`
- [x] Contact page — form with inline validation + dummy success; three pins on one map; layout matches home sections
- [x] Why uPVC page — Kathmandu SEO landing (hero 3D, comparison, FAQ JSON-LD, sitemap); reuses home casement/showcase/before-after
- [x] Products overview — `/products` hero 3D + family jumps + filterable grid (PNG/fluted posters); sitemap + CollectionPage JSON-LD
- [x] Coming-soon placeholders — `/get-quote`, `/about` (noindex until the real pages ship); `/gallery` is live
- [x] Doorway intro first-load — no HDRI, `compileAsync` gate, hero canvas deferred until overlay completes, intro lock on other canvases, 2.8s fail-open
- [x] First-load polish — once-only exit drops intro WebGL before hero mounts; shorter mobile door timeline; snappier hero + section reveals
- [x] Hero load — eager stage, prefetch viewer during intro, open after compile, shared device budget
- [x] Render quality policy — `components/three/quality.ts`: one tier table for DPR, MSAA, contact shadow, glass and HDRI, so phones render the model at the same fidelity as desktops and only metered or low-memory devices step down
- [x] Testimonials — phone snap row / three equal cards from `md` up, Kathmandu valley reviews with neighbourhood lines
- [x] Stats band — 20 years, 15,000+ installations; cream display figures with hairline columns
- [x] CTA section — solid navy, split headline/actions, no pulsing gold blob
- [x] Product catalogue filters — sticky chips aligned with hero pills; finish swatches + snap scroll

---

## Done

- [x] Initial Next.js scaffold
- [x] Documentation tree (docs/)
- [x] Cursor rules (.cursor/rules/)
- [x] Design tokens in globals.css
- [x] Fonts: Fraunces + Inter in layout.tsx
- [x] lib/types.ts + lib/getData.ts + lib/constants.ts + lib/schemas.ts
- [x] Placeholder JSON data files
- [x] DATA-MODEL.md + ADRs
- [x] AGENTS.md project rules block
- [x] Install framer-motion and zod
- [x] (marketing) route group + app/template.tsx
- [x] UI primitives: AnimatedText, RevealOnScroll, MagneticButton, Marquee, AnimatedCounter
- [x] OpeningTypeDemo SVG animations
- [x] Layout shell: Header, MegaMenu, Footer, MobileNav
- [x] Home page: Hero, USPStrip, ProductCategoryShowcase, OpeningTypesExplainer
- [x] Home page: BeforeAfterSlider, ProcessTimeline, TestimonialsMarquee, StatsCounter
- [x] Home page: GalleryTeaser, CTASection, full page compose
- [x] GSAP ScrollTrigger cinematic section (ScrollStorySection)
- [x] CurtainWindowReveal — curtain roll + window light bloom + color swatches on scroll
- [x] HeroCurtainIntro — page-load curtain opening gesture (superseded by DoorwayIntro)
- [x] ColorFinishes section — 8 subtle RAL/woodgrain swatches
- [x] Premium animations: PremiumText, ImageReveal, real Unsplash imagery
- [x] Hero full-bleed photography + parallax + adaptive header
- [x] Install three, @react-three/fiber, @react-three/drei
- [x] ADR 006 — parametric 3D geometry instead of downloaded models

---

## Notes

`components/home/CurtainWindowReveal.tsx` is no longer mounted on the home page —
`ScrollDoorSequence` replaced it. Delete it once the 3D sequence is signed off.

`components/home/HeroCarousel.tsx` (and `lib/heroSlides.ts`, `OpeningSequencePlayer`) are no
longer mounted — the 3D `Hero` replaced the carousel. Delete after sign-off.

---

*Last updated: 2026-09-27*
