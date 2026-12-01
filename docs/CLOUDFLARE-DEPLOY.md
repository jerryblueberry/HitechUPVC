# Cloudflare Workers deploy (OpenNext)

Status: review  
Last reviewed: 2026-11-25 (apex/www Custom Domains live; local DNS cache may lag)

## Account

- Cloudflare login: `hitechglass06@gmail.com`
- Account ID: `e78cc031e1d4b31a895d06a16c822a74`
- Zone: `hitechgroupnepal.com` (active)
- Worker: `hitech-upvc`

## Production URLs

| Host | Status |
|------|--------|
| https://www.hitechgroupnepal.com | **Live** (Workers Custom Domain → `hitech-upvc`) |
| https://hitechgroupnepal.com | **Live** (Workers Custom Domain → `hitech-upvc`) |
| https://upvc.hitechgroupnepal.com | Live interim (optional to remove) |
| https://hitech-upvc.hitechglass06.workers.dev | Live (workers.dev) |

Vercel A/CNAME records for apex/www were removed; Custom Domains attached 2026-11-25.

## Optional DNS follow-ups

1. Remove interim Custom Domain `upvc.hitechgroupnepal.com` if unused.
2. Apex → www Redirect Rule for a single canonical host.
3. Confirm: `curl -sI https://www.hitechgroupnepal.com` shows `server: cloudflare` and `x-opennext: 1`.

## Commands

```bash
npx wrangler login          # must be hitechglass06@gmail.com
npm run preview             # OpenNext build + local Workers runtime
npm run deploy              # build + deploy Worker + routes
```

## Env

| Var | Where |
|-----|--------|
| `NEXT_PUBLIC_SITE_URL` | `.env.production` (build) + `wrangler.jsonc` `vars` |
| `NEXT_PUBLIC_GTM_ID` | same |
| `NEXTJS_ENV` | `.dev.vars` for local Workers preview |

`.env.production` is gitignored via `.env*` — keep a local copy; values are duplicated in `wrangler.jsonc` for the Worker runtime.

## Optional next steps

1. **R2 incremental cache** — add a payment method in the Cloudflare dashboard, then:
   ```bash
   npx wrangler r2 bucket create hitech-upvc-next-cache
   ```
   Wire the bucket in `wrangler.jsonc` + `open-next.config.ts` (see https://opennext.js.org/cloudflare/caching).
2. **GitHub auto-deploy** — Workers Builds connected to `jerryblueberry/HitechUPVC` `main`.
3. Finish DNS cutover above so apex/www leave Vercel.
