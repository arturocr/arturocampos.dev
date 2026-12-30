# arturocampos.dev

Personal website and blog built with Next.js, TypeScript, and Tailwind CSS. Content is served in two languages — English and Spanish — using a custom i18n routing setup.

## Tech Stack

- **[Next.js](https://nextjs.org)** — App Router with image optimization
- **[React](https://react.dev)** — v19
- **[TypeScript](https://www.typescriptlang.org)** — strict mode
- **[Tailwind CSS](https://tailwindcss.com)** — v4 with CSS-based theme configuration
- **[MDX](https://mdxjs.com)** via [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) — for blog posts and page content
- **[Vercel](https://vercel.com)** — deployment

## Project Structure

```
├── app/
│   ├── api/page-views/route.ts# Page views from Google Analytics
│   └── [locale]/              # Locale-aware pages
│       ├── layout.tsx         # Root layout (html lang, metadata, GA scripts, Header + Footer)
│       ├── [...rest]/page.tsx # Sends unknown URLs to the 404 page
│       ├── page.tsx           # Home
│       ├── blog/
│       │   ├── page.tsx       # Blog listing
│       │   └── [slug]/page.tsx# Individual blog post
│       ├── projects/
│       │   ├── page.tsx       # Projects listing
│       │   └── tax-calculator-crc/page.tsx
│       └── uses/page.tsx
├── components/                # React components (server and client)
├── data/
│   ├── content/               # Static page content (index, uses) in {en,es}/
│   ├── posts/                 # Blog posts as MDX files in {en,es}/
│   └── calculator-config.json
├── i18n/                      # Translations and locale helpers
├── lib/                       # Content utilities and helper functions
├── proxy.ts                   # Locale routing middleware
├── public/                    # Static assets
├── scripts/                   # Sitemap generation (runs after each build)
├── styles/                    # Global CSS (Tailwind theme, Prism syntax highlighting)
└── types/                     # Shared type definitions
```

## Getting Started

Requires [Node.js](https://nodejs.org) 26 (pinned in `.nvmrc` and `package.json`) and [pnpm](https://pnpm.io).

```bash
git clone git@github.com:arturocr/arturocampos.dev.git
cd arturocampos.dev
pnpm install
cp .env.template .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

The site runs without these, but the related features need them. See `.env.template` for where to find the Google values; the Giscus ones come from [giscus.app](https://giscus.app).

| Variable                              | Used for                 |
| ------------------------------------- | ------------------------ |
| `GOOGLE_ANALYTICS_PROPERTY_ID`        | Page view counts         |
| `GOOGLE_CLIENT_EMAIL`                 | Page view counts         |
| `GOOGLE_PRIVATE_KEY`                  | Page view counts         |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`    | Google AdSense           |
| `NEXT_PUBLIC_ADSENSE_CALCULATOR_SLOT` | Ad on the tax calculator |
| `NEXT_PUBLIC_GISCUS_REPO`             | Giscus comments          |
| `NEXT_PUBLIC_GISCUS_REPO_ID`          | Giscus comments          |
| `NEXT_PUBLIC_GISCUS_CATEGORY_ID`      | Giscus comments          |

## Commands

| Command          | Description                               |
| ---------------- | ----------------------------------------- |
| `pnpm dev`       | Start the development server              |
| `pnpm build`     | Production build (also generates sitemap) |
| `pnpm start`     | Start the production server               |
| `pnpm lint`      | Run oxlint                                |
| `pnpm lint:fix`  | Run oxlint with auto-fix                  |
| `pnpm fmt`       | Format all files with oxfmt               |
| `pnpm fmt:check` | Check formatting without writing          |
| `pnpm test`      | Run the unit tests                        |

## Content

Blog posts and page content are MDX files under `data/`, organized by locale:

```
data/posts/en/my-post.mdx
data/posts/es/my-post.mdx
```

Each blog post starts with frontmatter. `slug` must match the file name, and `image` is optional:

```mdx
---
slug: my-post
date: '2024-01-01'
title: My Post Title
description: A short description of the post.
image: /images/blog/my-post.png
---
```

MDX files can embed `<Image>`, `<YouTube>`, and `<Vimeo>` components directly without importing them. Use string attributes for numeric values (e.g. `width="160"` not `width={160}`), as JSX expressions are stripped by the MDX renderer for security.

## Internationalization

The site supports English (`en`, default) and Spanish (`es`). `proxy.ts` handles locale routing — Spanish pages are served at `/es/*`, English pages at the root. UI strings live in `i18n/strings.ts` and are accessed via:

- `getTranslation(locale)` — server components
- `useTranslation()` hook — client components

## Commit Conventions

Commits follow [Conventional Commits](https://www.conventionalcommits.org/) enforced by commitlint + Husky. Allowed types: `build`, `chore`, `ci`, `content`, `deps`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `test`.
