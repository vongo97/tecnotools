---
name: nextjs-project-engineer
description: Use when implementing TecnoTools code changes in Next.js, React, Prisma, Tailwind, API routes, metadata, sitemap, lead capture, affiliate tracking, or database-backed product/category features.
---

# Next.js Project Engineer

## Goal

Implement TecnoTools features safely using the conventions of this repository.

## Required Context

Before editing code:

- Read `AGENTS.md`.
- Read `affiliate-business-rules.md`.
- Read `docs/informe-antigravity-afiliados.md`.
- If changing Next.js APIs, routing, metadata, caching, server components, or route handlers, read the relevant guide in `node_modules/next/dist/docs/` first.

## Technical Preferences

- Use Next.js App Router patterns already present in the repo.
- Prefer Server Components for SEO pages.
- Use Client Components only for interactivity that requires browser state.
- Use Prisma for persistent products, categories, leads, and tracking events.
- Keep TypeScript strict and explicit at boundaries.
- Do not expose `.env` secrets to client code.
- Keep affiliate links protected with `rel="noopener noreferrer sponsored"` and `target="_blank"`.

## Suggested Data Domains

Use or evolve models for:

- products;
- categories;
- leads;
- affiliate click events;
- comparisons;
- best-of content.

## Implementation Checklist

- Read relevant local docs before changing framework-sensitive code.
- Keep routes indexable for public SEO pages.
- Add metadata for new public pages.
- Record affiliate clicks before outbound redirect when tracking is part of the task.
- Validate forms server-side.
- Avoid inventing product data, prices, reviews, or discounts.

## Verification

After relevant code changes, run:

```powershell
npm run lint
npx tsc --noEmit
```

If a dev server is needed for visual verification, start it and verify the page in browser.
