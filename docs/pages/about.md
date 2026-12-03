# About Page
Status: review
Owner: agent
Last reviewed: 2026-12-03

## Purpose
Company story, services, the three Kathmandu-valley sites, principles, and service areas. Builds
trust for B2B and homeowner buyers.

## Route
`app/(marketing)/about/page.tsx` → `components/about/AboutView.tsx`

## Current state
Live. Copy lives in `data/about.json`; stats and addresses come from `data/company.json`.
Site cards show each location's phone (`address.phone`, e.g. Hitech Glass +977 981-0058285).
The services grid links to `/manufacturing` (uPVC manufacturing + glass processing cards).

## Data Sources
- `about.json` — hero, story, services, sites, values, service areas, CTA
- `company.json` — stats, contact addresses and phones

## Review Checklist
- [x] `/about` renders the full page with JSON-LD
- [x] Company stats from JSON
- [ ] Team cards (backlog)
