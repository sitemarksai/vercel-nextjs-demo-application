# ACME Co. Bookstore — Design Spec

**Owner:** Sitemarks AI, Inc.
**Date:** 2026-04-01
**Status:** Approved

## Overview

A playful, colorful marketing site + book catalog hybrid for a fictional bookstore called "ACME Co." Built as a demo application meant to be run on Vercel. Features a browsable catalog of ~25 public domain classics, curated collections, author spotlights, a blog, events, and more. No cart or checkout — the focus is showcasing the brand and inventory.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, React Server Components) |
| React | 19.2 (View Transitions, useEffectEvent, Activity) |
| UI Library | shadcn/ui (latest, installed via CLI) |
| Styling | Tailwind CSS v4 |
| Package Manager | pnpm |
| Deployment | Vercel |
| Content | Local JSON + MDX (blog) |
| Language | TypeScript (strict, zero `as any`) |

### Next.js 16 Features Used

- **`"use cache"` directive** — Cache pages, components, and functions with automatic cache key generation
- **`proxy.ts`** — Replaces `middleware.ts` for request-level logic (redirects, rewrites)
- **React Compiler** — Stable, built-in; automatic memoization, no manual `useMemo`/`useCallback`
- **View Transitions** — Smooth page navigation animations via React 19.2
- **Turbopack** — Default bundler for fast dev and builds

### Bootstrap Process

The project is bootstrapped using CLIs, not manual codegen:

```bash
pnpm dlx create-next-app@latest acme-bookstore --typescript --tailwind --app --use-pnpm
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button card input label badge accordion carousel dialog navigation-menu sheet separator skeleton
```

## Visual Identity — Sunset Palette

Playful and colorful. Rounded shapes, warm tones, friendly and approachable.

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#F97316` (orange-500) | CTAs, active states, links |
| Secondary | `#8B5CF6` (violet-500) | Accents, badges, highlights |
| Accent | `#06B6D4` (cyan-500) | Tags, category pills, info elements |
| Destructive | `#F43F5E` (rose-500) | Alerts, sale badges |
| Background | `#FFFBF5` (warm cream) | Page background |
| Card | `#FFFFFF` | Card surfaces |
| Foreground | `#1E293B` (slate-800) | Body text |
| Muted | `#F5F0EB` (warm gray) | Secondary backgrounds |

**Typography:**
- Headings: `Lora` serif font from Google Fonts (via `next/font/google`)
- Body: System sans-serif stack via Tailwind
- Border radius: `0.75rem` on all components for playful roundness

**Dark mode:** Supported via shadcn's built-in dark mode toggle.

## Project Structure

```
acme-bookstore/
├── app/
│   ├── layout.tsx                    # Root layout with SiteNav + Footer
│   ├── page.tsx                      # Homepage
│   ├── about/page.tsx                # About ACME Co.
│   ├── blog/
│   │   ├── page.tsx                  # Blog listing
│   │   └── [slug]/page.tsx           # Blog post (MDX)
│   ├── books/
│   │   ├── page.tsx                  # Full catalog with search/filter
│   │   ├── [slug]/page.tsx           # Book detail
│   │   └── category/[slug]/page.tsx  # Genre-filtered catalog
│   ├── collections/
│   │   ├── page.tsx                  # All collections
│   │   └── [slug]/page.tsx           # Single collection (Staff Picks, etc.)
│   ├── authors/
│   │   └── [slug]/page.tsx           # Author spotlight
│   ├── events/page.tsx               # Upcoming events
│   ├── locations/page.tsx            # Store locations
│   ├── faq/page.tsx                  # FAQ accordion
│   ├── contact/page.tsx              # Contact form
│   └── api/
│       └── books/
│           ├── route.ts              # GET: search + filter + paginate
│           └── [slug]/route.ts       # GET: single book by slug
├── components/
│   ├── ui/                           # shadcn components (CLI-installed)
│   ├── book-card.tsx
│   ├── book-grid.tsx
│   ├── category-card.tsx
│   ├── event-card.tsx
│   ├── author-card.tsx
│   ├── hero-section.tsx
│   ├── newsletter-form.tsx
│   ├── book-of-the-month.tsx
│   ├── search-bar.tsx
│   ├── filter-sidebar.tsx
│   ├── page-header.tsx
│   ├── site-nav.tsx
│   └── footer.tsx
├── data/
│   ├── books.json
│   ├── authors.json
│   ├── events.json
│   ├── locations.json
│   ├── collections.json
│   ├── faq.json
│   └── blog/                         # MDX blog posts
│       ├── welcome-to-acme.mdx
│       ├── summer-reading-list.mdx
│       └── ...
├── lib/
│   ├── types.ts                      # All TypeScript types
│   ├── data.ts                       # Data access functions
│   └── utils.ts                      # Utility helpers (cn, etc.)
├── public/
│   ├── covers/                       # Book cover images
│   ├── authors/                      # Author photos
│   ├── favicon.ico
│   └── og-image.png
├── proxy.ts                          # Request-level logic (Next.js 16)
├── CLAUDE.md                         # AI agent project guidance
├── AGENTS.md                         # AI coding agent patterns
├── README.md                         # Public documentation
├── LICENSE                           # MIT
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Pages

### Homepage (`/`)

Sections in order:
1. **Hero** — Bold headline ("Your neighborhood bookstore, reimagined"), playful graphic, CTA to browse catalog
2. **Book of the Month** — Featured book with cover, blurb, and link to detail page
3. **Staff Picks carousel** — Horizontal scrollable row of 4-6 BookCards
4. **Browse by Category** — Grid of CategoryCards with icons and book counts
5. **New Arrivals** — Row of recently added books
6. **Upcoming Events** — Next 3 EventCards with dates and descriptions
7. **Newsletter signup** — Email input with playful copy ("Get bookish with us")
8. **Testimonials** — 3-4 customer quote cards

### Book Catalog (`/books`)

- Responsive grid of BookCards (cover, title, author, genre badge)
- FilterSidebar: genre checkboxes, sort dropdown (title, date added)
- SearchBar at top — debounced, hits `GET /api/books?q=...`
- Pagination
- Server component with `"use cache"` for initial render; client-side search/filter via API

### Book Detail (`/books/[slug]`)

- Large cover image
- Title, author (linked to author spotlight), genre badges
- Full description, publication year, page count, ISBN
- "You might also like" — 3-4 related books by genre
- Back to catalog link

### Category Pages (`/books/category/[slug]`)

- Filtered catalog view for a specific genre
- Category name + description at top
- Same BookGrid layout as main catalog

### Collections (`/collections`)

- Grid of collection cards (Staff Picks, New Arrivals, Bestsellers, Award Winners, Hidden Gems, Seasonal Reads)
- Each links to `/collections/[slug]`

### Single Collection (`/collections/[slug]`)

- Collection title + editorial description
- BookGrid of books in the collection

### Author Spotlight (`/authors/[slug]`)

- Author photo, full bio, personal quote
- Grid of their books in the catalog

### Blog Listing (`/blog`)

- Cards with title, date, excerpt, category tag
- Sorted by date descending

### Blog Post (`/blog/[slug]`)

- MDX-rendered content with rich formatting
- Frontmatter: title, date, excerpt, author, tags
- Can embed book references

### Events (`/events`)

- List of upcoming EventCards
- Each event: title, date, description, location, type badge (reading/signing/bookclub/workshop)

### Store Locations (`/locations`)

- 2-3 fictional ACME Co. locations
- Each: name, address, city, hours, phone
- Map placeholder graphic

### About (`/about`)

- ACME Co. story and mission
- Team section with placeholder photos
- Values/pillars

### FAQ (`/faq`)

- Accordion (shadcn) with Q&A entries from `data/faq.json`

### Contact (`/contact`)

- Form: name, email, message (demo only, no backend submission)
- Store email, phone, social media links

## Data Layer

### Types (`lib/types.ts`)

```typescript
interface Book {
  slug: string
  title: string
  author: string          // references Author.slug
  description: string
  genre: string[]
  publishedYear: number
  pageCount: number
  coverImage: string
  isbn: string
  collections: string[]
  bookOfTheMonth?: {
    month: string
    year: number
    blurb: string
  }
}

interface Author {
  slug: string
  name: string
  bio: string
  photo: string
  quote: string
}

interface StoreEvent {
  slug: string
  title: string
  date: string            // ISO date string
  description: string
  location: string        // references Location.slug
  type: "reading" | "signing" | "bookclub" | "workshop"
}

interface Location {
  slug: string
  name: string
  address: string
  city: string
  hours: string
  phone: string
}

interface Collection {
  slug: string
  name: string
  description: string
  icon: string            // Lucide icon name
}

interface FAQEntry {
  question: string
  answer: string
}

interface BlogPostMeta {
  slug: string
  title: string
  date: string
  excerpt: string
  author: string
  tags: string[]
}
```

### Data Access (`lib/data.ts`)

Typed functions that read JSON files at build time or in server components:

- `getBooks(): Book[]`
- `getBookBySlug(slug: string): Book | undefined`
- `getBooksByGenre(genre: string): Book[]`
- `getBooksByCollection(collection: string): Book[]`
- `searchBooks(query: string, filters: { genre?: string; sort?: string; page?: number; limit?: number }): { books: Book[]; total: number }`
- `getAuthors(): Author[]`
- `getAuthorBySlug(slug: string): Author | undefined`
- `getEvents(): StoreEvent[]`
- `getLocations(): Location[]`
- `getCollections(): Collection[]`
- `getFAQ(): FAQEntry[]`
- `getBlogPosts(): BlogPostMeta[]`

All functions return properly typed results. No `as any` casts. Use `unknown` + type guards for JSON parsing.

### API Routes

**`GET /api/books`**
- Query params: `q` (search text), `genre` (filter), `sort` (title | date), `page` (number), `limit` (number, default 12)
- Returns: `{ books: Book[]; total: number; page: number; totalPages: number }`
- Searches across title, author name, and description

**`GET /api/books/[slug]`**
- Returns: `Book` object or 404

### Caching Strategy

- Page-level `"use cache"` on all static pages (book detail, author, blog, about, FAQ, locations, events)
- Catalog listing uses `"use cache"` on the server component for initial render
- Client-side search/filter hits API routes for dynamic results
- Blog MDX compiled at build time

## Seed Data

~25 public domain classics spread across genres:

**Fiction/Classic:** Pride and Prejudice, The Great Gatsby, Jane Eyre, Wuthering Heights, Anna Karenina
**Science Fiction & Fantasy:** Frankenstein, The Time Machine, A Journey to the Center of the Earth, The War of the Worlds
**Mystery & Thriller:** The Hound of the Baskervilles, The Murders in the Rue Morgue, The Moonstone
**Horror:** Dracula, The Strange Case of Dr Jekyll and Mr Hyde, The Turn of the Screw
**Adventure:** Moby Dick, Treasure Island, The Call of the Wild, Robinson Crusoe
**Poetry:** Leaves of Grass, The Collected Poems of Emily Dickinson
**Children's:** Alice's Adventures in Wonderland, The Wonderful Wizard of Oz, Peter Pan
**Non-Fiction/Philosophy:** Walden, The Art of War

Each book gets: real description, accurate publication year, page count, genre tags, collection assignments, and a placeholder cover image.

## Components

### shadcn/ui Components (CLI-installed)

Button, Card, Input, Label, Badge, Accordion, Carousel, Dialog, Navigation Menu, Sheet, Separator, Skeleton

### Custom Components

| Component | Purpose | Composes |
|-----------|---------|----------|
| `BookCard` | Book cover + title + author + genre badge with hover animation | Card, Badge |
| `BookGrid` | Responsive grid of BookCards with loading skeletons | BookCard, Skeleton |
| `CategoryCard` | Icon + genre name + book count, links to category | Card |
| `EventCard` | Date badge + title + description + location | Card, Badge |
| `AuthorCard` | Circular photo + name + book count | Card |
| `HeroSection` | Homepage hero with headline + CTA | Button |
| `NewsletterForm` | Email input + submit button with microcopy | Input, Button |
| `BookOfTheMonth` | Featured book spotlight | Card, Button |
| `SearchBar` | Debounced search input hitting API route | Input |
| `FilterSidebar` | Genre checkboxes + sort dropdown | Checkbox, Select |
| `PageHeader` | Page title + subtitle + optional breadcrumb | — |
| `SiteNav` | Responsive nav with mobile drawer | Navigation Menu, Sheet, Button |
| `Footer` | Links, social icons, newsletter, copyright | — |

### Interactions & Polish

- **View Transitions** for page navigation animations (React 19.2)
- **Hover effects** on cards — subtle scale + shadow lift
- **Skeleton loaders** while search results load
- **Responsive** — mobile-first, breakpoints at sm/md/lg
- **Dark mode** — toggle via shadcn's built-in system
- **Accessible** — shadcn ARIA handling + proper alt text, focus states, semantic HTML

## Documentation

### CLAUDE.md

Project-level guidance for AI agents:
- Tech stack: Next.js 16, shadcn/ui (CLI), Tailwind v4, pnpm, TypeScript strict
- **No `as any`** — use `unknown` + type guards, proper generics, discriminated unions
- Component patterns: shadcn CLI for UI primitives, custom components compose them
- Data access: always go through `lib/data.ts`, never import JSON directly in components
- File naming: kebab-case files, PascalCase component exports
- Styling: Tailwind only, no CSS modules, follow Sunset palette tokens
- pnpm commands: `pnpm dev`, `pnpm build`, `pnpm lint`
- Next.js 16 specifics: use `proxy.ts` not `middleware.ts`, use `"use cache"`, React Compiler is on

### AGENTS.md

Walkthrough guidance for AI coding agents:
- Repository map with purpose of each directory
- Common tasks: adding a new book, new page, new component, new blog post
- Data layer pattern: type in `types.ts` → JSON in `data/` → function in `data.ts` → API route → page
- Component creation: when to use shadcn vs custom, composition patterns
- Anti-patterns: `as any`, inline styles, direct JSON imports in pages, skipping types
- PR/commit conventions

### README.md

- Project description + screenshot placeholder
- Tech stack badges (Next.js, TypeScript, Tailwind, shadcn, Vercel)
- Getting started: `pnpm install && pnpm dev`
- Project structure overview
- "Built by Sitemarks AI, Inc." attribution
- MIT License

### Public Presentation

- `package.json` name: `acme-bookstore`, author: `Sitemarks AI, Inc.`
- Favicon + OG image with ACME Co. branding
- Meta tags on every page via Next.js metadata API
- Footer: "© 2026 ACME Co. Bookstore. A demo by Sitemarks AI, Inc."
- MIT License
- `.gitignore` includes `.superpowers/`, `.env*`, `node_modules`, `.next`
