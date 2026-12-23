# folio

Source for [divinne.dev](https://divinne.dev), the portfolio of Divinne Amunega, a software engineer in Lagos building backend and AI-integrated systems. I'm currently building [PhishCore](https://phishcore.com).

## Stack

- **[Astro 7](https://astro.build)** with React 19 islands for the interactive parts
- **Tailwind CSS 4** for styling, with GSAP and Lenis for scroll and entrance motion
- **Cloudflare Workers** via `@astrojs/cloudflare`: project pages are prerendered, while the homepage, blog, and API routes run on the worker
- **Cloudflare D1** for blog post like counts, one row per post and browser fingerprint
- **dev.to API** as the blog source, cached for five minutes

## Running locally

Requires Node 22.23.4+ and [pnpm](https://pnpm.io).

```sh
pnpm install
npx cf d1 migrations apply ad951ff7-a26e-4dbb-996d-97b39936b8b3 --local   # likes table
pnpm dev               # http://localhost:4321
```

| Command        | What it does                                 |
| :------------- | :------------------------------------------- |
| `pnpm dev`     | Dev server on `localhost:4321`               |
| `pnpm build`   | Production build to `dist/`                  |
| `pnpm preview` | Serve the production build locally           |

## Where the content lives

Most edits are data, not markup:

| File                       | Holds                                             |
| :------------------------- | :------------------------------------------------ |
| `src/config/site.ts`       | Name, title, meta description, social links, SEO  |
| `src/data/projects.ts`     | Projects and their display order (`projectOrder`) |
| `src/data/talks.ts`        | Conference talks for the Speaking section         |
| `public/projects/`         | Social preview images; `shots/` has the list images |

Each entry in `projects.ts` generates a page at `/projects/<slug>`.

## Deploying

Pushes to `master` deploy through Workers Builds (`npx cf build`, then `npx cf deploy --prebuilt`). To deploy by hand:

```sh
pnpm run deploy
```

Worker settings, the `divinne.dev` domain and the D1 binding are in `cloudflare.config.ts`. Schema changes go in `migrations/`; apply them with `npx cf d1 migrations apply <database id>` before deploying code that needs them.
