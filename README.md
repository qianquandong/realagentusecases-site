# Real Agent Use Cases

The funnel site for **Real Agent Use Cases** — Jack Qian's weekly interview series with working professionals about how they actually use AI agents.
The site helps readers explore [AI Man Jack’s training for teams](https://aimanjack.com/ai-training/) and request a quote. No newsletter sign-up.

If you're reading this, this is *not* the podcast / video — it's the doormat.

Hosted at: [realagentusecases.com](https://realagentusecases.com)
Each interview ships in three formats: written breakdown (here), audio podcast (Xiaoyuzhou), and video (YouTube).

---

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (CSS-based config in `app/globals.css`)
- MDX articles via `next-mdx-remote` + `gray-matter`
- Geist Sans / Mono + Source Serif 4 (via `next/font`)
- Bilingual (English + Chinese) — no i18n library, just two TS dictionaries

---

## Quick start

```bash
pnpm install
cp .env.example .env.local       # fill the placeholders
pnpm dev                         # http://localhost:3000
pnpm build                       # production build
```

---

## Where things live

```
app/
  layout.tsx                    # root layout, fonts, og defaults, console easter egg
  globals.css                   # theme tokens (@theme), .post-body styles
  [locale]/
    layout.tsx                  # wraps locale pages with Header + Footer
    page.tsx                    # homepage: Hero / About / Final CTA
    posts/[slug]/page.tsx       # single article page (MDX)
                                # /subscribe is now handled by worker/index.ts (legacy URL)
  sitemap.ts                    # dynamic sitemap.xml from posts
  robots.ts                     # robots.txt
  opengraph-image.tsx           # 1200×630 OG card (dynamic, branded)
proxy.ts                        # Next 16 successor to middleware — locale routing
content/posts/                  # *-en.mdx + *-zh.mdx pairs (drop new posts here)
components/                     # Header, Footer, Logo, QuoteButton, TrainingCta, etc.
lib/
  config.ts                     # Locales, quoteUrl(), social links
  content.ts                    # MDX file reader + frontmatter parser
  i18n/                         # en.ts, zh.ts, types.ts
```

---

## Writing a new post

Posts are MDX files in `content/posts/`. Each issue has **two files** — one per locale:

```
content/posts/
  2026-05-13-welcome-en.mdx
  2026-05-13-welcome-zh.mdx
```

Filename format: `<slug>-<en|zh>.mdx`. The `<slug>` is what shows in the URL — keep it lowercase, dash-separated.

Frontmatter for each file:

```mdx
---
title: "Welcome — Real Agent Use Cases starts here"
date: "2026-05-13"
excerpt: "One-sentence summary used in og:description and meta description."
---

Body in MDX — markdown plus React components if you want them.
```

**You don't need to ship both languages at once.** If only `*-en.mdx` exists, the post shows on `/en/posts/<slug>` but not on `/zh/...` (404 there). Add the matching `-zh.mdx` later.

The post page renders body text in **Source Serif 4** for English, system Chinese sans for Chinese.

### Embedding YouTube

Inside any MDX file you can drop the YouTube interview right into the body:

```mdx
<YouTube id="dQw4w9WgXcQ" title="Interview with [Name] — How they actually use AI for FP&A" />
```

The `id` is the YouTube video ID (the part after `v=` in the URL). Renders as a 16:9 lazy-loaded `youtube-nocookie` iframe.

To add a podcast embed (Xiaoyuzhou / Spotify / Apple) later, add a similar component under `components/mdx/` and re-export it from the MDX components map in `app/[locale]/posts/[slug]/page.tsx`.

---

## Editing site copy

Hero / About / final CTA copy lives in `lib/i18n/en.ts` and `lib/i18n/zh.ts`. Change strings there — both files share the same `Dict` shape from `lib/i18n/types.ts`.

---

## Environment

`.env.local` (local dev, not committed) and Cloudflare Pages env vars (production):

| Var | Where it's used | What |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Build (sitemap, og:url, metadata) | Canonical site URL (e.g. `https://realagentusecases.com`) |

---

## Deploying to Cloudflare Pages

This site is a **static export** (`output: 'export'` in next.config.ts) plus a single **Cloudflare Worker** at `worker/index.ts` (declared in `wrangler.jsonc`):

- `/` — Worker reads `Accept-Language` + `NEXT_LOCALE` cookie → 302 to `/en/` or `/zh/`
- `/subscribe` — legacy URL, 302 to the training quote page (`/quote` does the same)
- Everything else — falls through to the static asset binding (`out/` directory)

### One-time setup

1. **Push to GitHub** (this repo is already on GitHub).

2. **Workers & Pages → Create application → Connect to Git** (Cloudflare's unified Workers Builds flow)
   - Pick `realagentusecases-site`
   - Production branch: `main`

3. **Build settings** (most are auto-detected from `wrangler.jsonc`):
   - Build command: `pnpm run build`
   - Deploy command: `npx wrangler deploy` (default)
   - Root directory: `/`

4. **Environment variables** (under "Settings → Variables and Secrets"):
   - `NEXT_PUBLIC_SITE_URL` = `https://realagentusecases.com`

5. **First deploy.** Build ~60-90s. You'll get a `*.workers.dev` URL.

### Custom domain

6. Workers project → **Settings → Domains & Routes → Add custom domain** → `realagentusecases.com`
   - Domain bought through Cloudflare Registrar = DNS records added automatically.
   - SSL provisions in ~1 minute.

### Verify after deploy

- `curl -I https://realagentusecases.com/subscribe` → `302` + `Location: https://realagentusecases.com/en/quote/` (or `/zh/`)
- `https://realagentusecases.com/sitemap.xml` lists every page
- `https://realagentusecases.com/opengraph-image` returns a PNG
- Hit `/` from a Chinese-locale browser → redirects to `/zh/`; from English → `/en/`
- Click "Get a quote" → this site's quote form opens. Requests post to aimanjack.com's `/v1/intake` (`QUOTE_FORM_URL` in `lib/config.ts`), which emails jack@aimanjack.com and creates a CRM lead; that endpoint must allow this site's origin
- Open in iPhone Safari, Android Chrome, desktop Chrome

### Future deploys

Every `git push origin main` triggers a new Cloudflare Pages build automatically. Preview deploys for branches and PRs come for free.

---

## Notes

- **Dark theme by default.** Light mode wasn't built — there's a `color-scheme: dark` declaration in `globals.css`. If you want both, you'd add a `[data-theme]` toggle and duplicate the theme tokens.
- **No analytics installed.** Add Plausible or Vercel Analytics post-launch when there's actually data to look at.
- **No tests, no Storybook, no monorepo.** This is a 4-page funnel; complexity should match.
- **Console easter egg** — open DevTools on any page, you'll see a hello message in `--color-brand`-ish green.
- **Footer easter egg** — hover the small italic line at the very bottom. Slowly.

---

## License

Personal project. Not open-sourced.
