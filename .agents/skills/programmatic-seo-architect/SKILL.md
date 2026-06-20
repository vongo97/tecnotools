---
name: programmatic-seo-architect
description: Use when creating or modifying TecnoTools SEO structure, product/category/comparison routes, metadata, sitemap, schema.org JSON-LD, internal linking, or scalable content templates for affiliate pages.
---

# Programmatic SEO Architect

## Goal

Create an indexable, scalable SEO structure for affiliate content.

## Core Rules

- Give every product, category, comparison, and best-of page a stable, clean URL.
- Use unique `title`, `description`, H1, canonical URL, and Open Graph data per page.
- Prefer server-rendered or statically generated content for SEO pages.
- Avoid duplicate pages that target the same keyword with nearly identical content.
- Add internal links between categories, products, alternatives, comparisons, and best-of pages.

## Recommended Route Types

- `/categorias/[slug]`
- `/productos/[slug]`
- `/comparativas/[slug]`
- `/mejores/[slug]`

## Metadata Rules

For every SEO page, generate:

- page title under roughly 60 characters when possible;
- meta description that explains the value and encourages clicks;
- canonical URL;
- Open Graph title and description;
- product/category-specific keywords through natural content, not keyword stuffing.

## Schema Rules

Use JSON-LD where appropriate:

- `Product` for product pages.
- `FAQPage` for useful FAQ blocks.
- `BreadcrumbList` for navigational context.
- `ItemList` for rankings and best-of pages.

Do not add fake ratings, fake review counts, fake availability, or invented prices.

## Sitemap Rules

- Include all published product, category, comparison, and best-of pages.
- Exclude drafts, test pages, admin pages, and pages without useful content.
- Update sitemap generation when new route families are added.

## Review Checklist

- Does the URL target one clear search intent?
- Does the page have unique metadata?
- Is the page indexable and useful without client-only JavaScript?
- Is there relevant schema without fabricated data?
- Are related pages linked naturally?
- Is the sitemap aware of this route type?
