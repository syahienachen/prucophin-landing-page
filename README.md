# PRUCOPHIN — landing page

The bilingual (English / Bahasa Indonesia) marketing site for **PRUCOPHIN**, a creative technology and IT solutions partner. *Think Wisely. Build Meaningfully.*

**Live:** [prucophin.vercel.app](https://prucophin.vercel.app)

![PRUCOPHIN home page](docs/screenshot-home.jpg)

## What's on the site

- **Home** — hero, six service lines, the PRU·CO·PH·IN method, selected work, sectors, engagement models with a three-question "which model fits?" matcher, process, testimonials, FAQ and an inquiry form.
- **Services** — an index plus one page per service (web, UI/UX, custom software, mobile, IT consulting, cloud & DevOps).
- **Works, Insights, About, Contact.**
- **Privacy Policy and Terms of Service**, with the legal entity read from environment variables.
- Sitemap with `en`/`id` alternates, `robots.txt`, generated Open Graph image, localized 404 and error pages.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, partial prerendering) and React 19
- TypeScript, Tailwind CSS 4
- Vitest and Testing Library for unit tests
- Deployed on Vercel; GitHub Actions runs lint, type-check, tests and build on every pull request

## How it's built

- **Language without a URL prefix.** `src/proxy.ts` reads the `prucophin-locale` cookie and rewrites `/about` to `/[locale]/about`, so the first paint is already in the right language and the address bar stays clean.
- **Copy lives in JSON.** Everything a visitor reads is in `content/*.json`, with an `en` and an `id` block of the same shape. `src/lib/content.ts` picks the block for the current locale.
- **One place for the legal entity.** `src/lib/entity.ts` reads the contact email and company details from env. Anything unset shows as "—" instead of a made-up value.

```
content/          page copy, en + id
src/app/[locale]/ routes
src/components/   home sections, site chrome, UI pieces
src/lib/          locale, content lookup, entity, site URL
src/proxy.ts      locale rewrite
```

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # optional; every key has a safe fallback
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types and run `tsc` |
| `npm test` | Run the unit tests once |
| `npm run test:coverage` | Tests with coverage (80% minimum on `src/lib`, the proxy, sitemap and robots) |

## Environment variables

See [`.env.example`](.env.example). Set the same keys in the Vercel project for production.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for the sitemap, robots and metadata |
| `NEXT_PUBLIC_CONTACT_EMAIL` | The address shown in the footer, legal pages and inquiry forms |
| `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_LEGAL_ENTITY_FORM`, `NEXT_PUBLIC_LEGAL_ADDRESS`, `NEXT_PUBLIC_LEGAL_REGISTRATION`, `NEXT_PUBLIC_LEGAL_CONTROLLER`, `NEXT_PUBLIC_LEGAL_EFFECTIVE_DATE`, `NEXT_PUBLIC_LEGAL_JURISDICTION` | Company details printed on the Privacy Policy and Terms |

## License

[MIT](LICENSE)
