# ACME Co. Bookstore

A playful, colorful marketing site and book catalog for a fictional bookstore. Built with Next.js 16, shadcn/ui, and Tailwind CSS v4 — designed to run on Vercel.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-000)](https://ui.shadcn.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Features

- **Book Catalog** — Browse ~25 public domain classics with search, filter, and pagination
- **Curated Collections** — Staff Picks, New Arrivals, Bestsellers, Award Winners, Hidden Gems, Seasonal Reads
- **Author Spotlights** — Dedicated pages for each author with bio and book listings
- **Blog** — MDX-powered blog with rich content
- **Events** — Upcoming readings, workshops, and book clubs
- **Store Locations** — Three fictional bookstore locations
- **Dark Mode** — Full light/dark theme support
- **Responsive** — Mobile-first design that works on all screen sizes

## Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd acme-bookstore

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Tech Stack

- **Next.js 16** — App Router, React Server Components, `"use cache"` directive
- **React 19.2** — View Transitions, React Compiler
- **shadcn/ui** — Accessible component primitives
- **Tailwind CSS v4** — Utility-first styling
- **TypeScript** — Strict mode, zero `as any`
- **MDX** — Blog post rendering
- **pnpm** — Package management

## Project Structure

```
├── app/          # Pages and API routes
├── components/   # UI components (shadcn + custom)
├── data/         # JSON seed data and MDX blog posts
├── lib/          # Types, data access, utilities
└── public/       # Static assets
```

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## License

MIT — see [LICENSE](LICENSE) for details.

---

Built by [Sitemarks AI, Inc.](https://sitemarks.ai)
