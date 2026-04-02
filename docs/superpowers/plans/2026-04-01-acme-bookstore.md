# ACME Co. Bookstore Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a playful, colorful marketing site + book catalog for a fictional "ACME Co." bookstore, deployable on Vercel, with ~25 public domain classics as seed data.

**Architecture:** Next.js 16 App Router with React Server Components. Local JSON data served through typed access functions and API routes. shadcn/ui components styled with Tailwind v4 using a custom "Sunset Palette" theme. Blog posts via MDX. Zero external runtime dependencies.

**Tech Stack:** Next.js 16, React 19.2, shadcn/ui (CLI-installed), Tailwind CSS v4, pnpm, TypeScript (strict, no `as any`)

**Spec:** `docs/superpowers/specs/2026-04-01-acme-bookstore-design.md`

---

## File Map

### Files Created

| File | Responsibility |
|------|---------------|
| `lib/types.ts` | All TypeScript interfaces (Book, Author, StoreEvent, Location, Collection, FAQEntry, BlogPostMeta) |
| `lib/data.ts` | Data access functions — reads JSON, parses with type guards, provides query/filter/search |
| `lib/utils.ts` | `cn()` helper (created by shadcn init) |
| `data/books.json` | Seed data: ~25 public domain books |
| `data/authors.json` | Seed data: author profiles |
| `data/events.json` | Seed data: upcoming events |
| `data/locations.json` | Seed data: 3 store locations |
| `data/collections.json` | Seed data: curated collection metadata |
| `data/faq.json` | Seed data: FAQ entries |
| `data/blog/welcome-to-acme.mdx` | Blog post: welcome post |
| `data/blog/summer-reading-list.mdx` | Blog post: summer reading picks |
| `data/blog/behind-the-shelves.mdx` | Blog post: store story |
| `components/site-nav.tsx` | Responsive navigation with mobile Sheet drawer |
| `components/footer.tsx` | Site footer with links, social, copyright |
| `components/page-header.tsx` | Reusable page title + subtitle + breadcrumb |
| `components/book-card.tsx` | Book cover + title + author + genre badge |
| `components/book-grid.tsx` | Responsive grid of BookCards with skeleton loading |
| `components/category-card.tsx` | Genre icon + name + count |
| `components/event-card.tsx` | Event with date badge + details |
| `components/author-card.tsx` | Circular photo + name + book count |
| `components/hero-section.tsx` | Homepage hero with CTA |
| `components/book-of-the-month.tsx` | Featured book spotlight |
| `components/newsletter-form.tsx` | Email signup with microcopy |
| `components/search-bar.tsx` | Debounced search input |
| `components/filter-sidebar.tsx` | Genre checkboxes + sort dropdown |
| `components/theme-toggle.tsx` | Dark/light mode toggle button |
| `components/testimonial-card.tsx` | Customer quote card |
| `components/cover-placeholder.tsx` | Colorful gradient placeholder for book covers |
| `components/author-placeholder.tsx` | Initials placeholder for author photos |
| `app/layout.tsx` | Root layout: fonts, SiteNav, Footer, theme provider |
| `app/page.tsx` | Homepage with all sections |
| `app/about/page.tsx` | About ACME Co. |
| `app/blog/page.tsx` | Blog listing |
| `app/blog/[slug]/page.tsx` | Single blog post (MDX) |
| `app/books/page.tsx` | Full catalog with search/filter |
| `app/books/[slug]/page.tsx` | Book detail page |
| `app/books/category/[slug]/page.tsx` | Genre-filtered catalog |
| `app/collections/page.tsx` | All collections |
| `app/collections/[slug]/page.tsx` | Single collection |
| `app/authors/[slug]/page.tsx` | Author spotlight |
| `app/events/page.tsx` | Events listing |
| `app/locations/page.tsx` | Store locations |
| `app/faq/page.tsx` | FAQ accordion |
| `app/contact/page.tsx` | Contact page (server component) |
| `app/contact/contact-form.tsx` | Contact form (client component) |
| `app/api/books/route.ts` | GET: search + filter + paginate books |
| `app/api/books/[slug]/route.ts` | GET: single book by slug |
| `CLAUDE.md` | AI agent project guidance |
| `AGENTS.md` | AI coding agent patterns |
| `LICENSE` | MIT license |

### Files Modified

| File | Change |
|------|--------|
| `app/globals.css` | Replace default theme with Sunset Palette oklch variables |
| `package.json` | Update name, description, author fields |
| `README.md` | Replace scaffold README with project documentation |
| `.gitignore` | Add `.superpowers/` |
| `next.config.ts` | Add MDX support, React Compiler config |

---

## Phase 1: Foundation

### Task 1: Bootstrap Next.js + shadcn

**Files:**
- Modify: entire project root (scaffolded by CLI)

- [ ] **Step 1: Scaffold the Next.js 16 project**

Since we're already in the repo root, scaffold into a temp dir and move files up:

```bash
cd /tmp && pnpm dlx create-next-app@latest acme-bookstore --typescript --tailwind --app --use-pnpm --yes
```

Then move all files from `/tmp/acme-bookstore/` into the project root:

```bash
cp -a /tmp/acme-bookstore/. /Users/matthewzhao/code/vercel-nextjs-demo-application/
rm -rf /tmp/acme-bookstore
```

- [ ] **Step 2: Verify the scaffold works**

```bash
cd /Users/matthewzhao/code/vercel-nextjs-demo-application && pnpm dev
```

Expected: Dev server starts on localhost:3000 with the default Next.js page. Stop it with Ctrl+C.

- [ ] **Step 3: Initialize shadcn**

```bash
pnpm dlx shadcn@latest init -d
```

This creates `components.json` and sets up the `components/ui/` directory, `lib/utils.ts`, and updates `globals.css`. Accept all defaults (New York style, neutral base color, CSS variables enabled).

- [ ] **Step 4: Install all required shadcn components**

```bash
pnpm dlx shadcn@latest add button card input label badge accordion carousel dialog navigation-menu sheet separator skeleton checkbox select
```

- [ ] **Step 5: Install additional dependencies**

```bash
pnpm add next-mdx-remote lucide-react next-themes
```

`next-mdx-remote` for blog MDX rendering, `lucide-react` for icons (shadcn's default icon library), `next-themes` for dark mode toggle.

- [ ] **Step 6: Update package.json metadata**

Edit `package.json` to set:
```json
{
  "name": "acme-bookstore",
  "description": "ACME Co. Bookstore — A demo marketing site + book catalog built with Next.js 16 and shadcn/ui",
  "author": "Sitemarks AI, Inc.",
  "license": "MIT"
}
```

- [ ] **Step 7: Update .gitignore**

Append to `.gitignore`:
```
.superpowers/
```

- [ ] **Step 8: Commit**

```bash
git add -A && git commit -m "feat: bootstrap Next.js 16 + shadcn/ui project"
```

---

### Task 2: Sunset Palette Theme + Typography

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Convert Sunset Palette hex colors to oklch and update globals.css**

Replace the `:root` and `.dark` CSS variable blocks in `app/globals.css` with the Sunset Palette. The key mapping:

| Token | Hex | oklch (approximate) |
|-------|-----|---------------------|
| Primary (orange) | `#F97316` | `oklch(0.705 0.191 47.604)` |
| Primary foreground | `#FFFFFF` | `oklch(1 0 0)` |
| Secondary (violet) | `#8B5CF6` | `oklch(0.541 0.238 293.541)` |
| Secondary foreground | `#FFFFFF` | `oklch(1 0 0)` |
| Accent (cyan) | `#06B6D4` | `oklch(0.715 0.143 215.221)` |
| Accent foreground | `#FFFFFF` | `oklch(1 0 0)` |
| Destructive (rose) | `#F43F5E` | `oklch(0.645 0.246 16.439)` |
| Background (warm cream) | `#FFFBF5` | `oklch(0.99 0.008 85)` |
| Card | `#FFFFFF` | `oklch(1 0 0)` |
| Foreground (slate-800) | `#1E293B` | `oklch(0.279 0.041 260)` |
| Muted (warm gray) | `#F5F0EB` | `oklch(0.955 0.01 75)` |
| Muted foreground | `#64748B` | `oklch(0.554 0.046 257)` |
| Border | `#E8DDD2` | `oklch(0.905 0.015 75)` |
| Input | `#E8DDD2` | `oklch(0.905 0.015 75)` |
| Ring (orange) | `#F97316` | `oklch(0.705 0.191 47.604)` |

Update `app/globals.css` — replace the full `:root` block with:

```css
:root {
  --radius: 0.75rem;
  --background: oklch(0.99 0.008 85);
  --foreground: oklch(0.279 0.041 260);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.279 0.041 260);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.279 0.041 260);
  --primary: oklch(0.705 0.191 47.604);
  --primary-foreground: oklch(1 0 0);
  --secondary: oklch(0.541 0.238 293.541);
  --secondary-foreground: oklch(1 0 0);
  --muted: oklch(0.955 0.01 75);
  --muted-foreground: oklch(0.554 0.046 257);
  --accent: oklch(0.715 0.143 215.221);
  --accent-foreground: oklch(1 0 0);
  --destructive: oklch(0.645 0.246 16.439);
  --destructive-foreground: oklch(1 0 0);
  --border: oklch(0.905 0.015 75);
  --input: oklch(0.905 0.015 75);
  --ring: oklch(0.705 0.191 47.604);
  --chart-1: oklch(0.705 0.191 47.604);
  --chart-2: oklch(0.541 0.238 293.541);
  --chart-3: oklch(0.715 0.143 215.221);
  --chart-4: oklch(0.645 0.246 16.439);
  --chart-5: oklch(0.828 0.189 84.429);
}
```

And the `.dark` block with:

```css
.dark {
  --background: oklch(0.17 0.02 260);
  --foreground: oklch(0.955 0.01 75);
  --card: oklch(0.22 0.025 260);
  --card-foreground: oklch(0.955 0.01 75);
  --popover: oklch(0.22 0.025 260);
  --popover-foreground: oklch(0.955 0.01 75);
  --primary: oklch(0.705 0.191 47.604);
  --primary-foreground: oklch(1 0 0);
  --secondary: oklch(0.541 0.238 293.541);
  --secondary-foreground: oklch(1 0 0);
  --muted: oklch(0.28 0.025 260);
  --muted-foreground: oklch(0.7 0.02 75);
  --accent: oklch(0.715 0.143 215.221);
  --accent-foreground: oklch(1 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --destructive-foreground: oklch(1 0 0);
  --border: oklch(1 0 0 / 12%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.705 0.191 47.604);
  --chart-1: oklch(0.705 0.191 47.604);
  --chart-2: oklch(0.6 0.238 293.541);
  --chart-3: oklch(0.75 0.143 215.221);
  --chart-4: oklch(0.704 0.191 22.216);
  --chart-5: oklch(0.828 0.189 84.429);
}
```

- [ ] **Step 2: Set up Lora font in root layout**

Update `app/layout.tsx` to import Lora from `next/font/google` and apply it as a CSS variable:

```tsx
import { Lora } from "next/font/google"
import localFont from "next/font/local"

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
})
```

Add `lora.variable` to the `<body>` className. Then in `globals.css`, add a utility class or extend the `@theme inline` block:

```css
@theme inline {
  --font-heading: var(--font-lora), Georgia, serif;
}
```

Use `font-heading` on headings throughout the app.

- [ ] **Step 3: Verify theme renders correctly**

```bash
pnpm dev
```

Open localhost:3000. The background should be a warm cream color, not pure white. Buttons should render orange. Stop dev server.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: apply Sunset Palette theme and Lora heading font"
```

---

### Task 3: TypeScript Types

**Files:**
- Create: `lib/types.ts`

- [ ] **Step 1: Create lib/types.ts with all interfaces**

```typescript
export interface Book {
  slug: string
  title: string
  author: string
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

export interface Author {
  slug: string
  name: string
  bio: string
  photo: string
  quote: string
}

export interface StoreEvent {
  slug: string
  title: string
  date: string
  description: string
  location: string
  type: "reading" | "signing" | "bookclub" | "workshop"
}

export interface Location {
  slug: string
  name: string
  address: string
  city: string
  hours: string
  phone: string
}

export interface Collection {
  slug: string
  name: string
  description: string
  icon: string
}

export interface FAQEntry {
  question: string
  answer: string
}

export interface BlogPostMeta {
  slug: string
  title: string
  date: string
  excerpt: string
  author: string
  tags: string[]
}

export interface PaginatedBooks {
  books: Book[]
  total: number
  page: number
  totalPages: number
}

export interface BookSearchFilters {
  genre?: string
  sort?: "title" | "date"
  page?: number
  limit?: number
}
```

- [ ] **Step 2: Verify types compile**

```bash
pnpm exec tsc --noEmit lib/types.ts
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add lib/types.ts && git commit -m "feat: add TypeScript interfaces for all data models"
```

---

### Task 4: Seed Data

**Files:**
- Create: `data/books.json`
- Create: `data/authors.json`
- Create: `data/events.json`
- Create: `data/locations.json`
- Create: `data/collections.json`
- Create: `data/faq.json`

- [ ] **Step 1: Create data/ directory**

```bash
mkdir -p data/blog public/covers public/authors
```

- [ ] **Step 2: Create data/authors.json**

Create 10 authors for our ~25 books. Use real public domain authors:

```json
[
  {
    "slug": "jane-austen",
    "name": "Jane Austen",
    "bio": "Jane Austen (1775-1817) was an English novelist known for her sharp social commentary and wit. Her works explore themes of love, family, and class in Regency-era England, and remain among the most beloved in the English language.",
    "photo": "/authors/jane-austen.jpg",
    "quote": "I declare after all there is no enjoyment like reading!"
  },
  {
    "slug": "herman-melville",
    "name": "Herman Melville",
    "bio": "Herman Melville (1819-1891) was an American novelist and poet best known for his whaling novel Moby-Dick. Though underappreciated in his lifetime, he is now considered one of the great American authors.",
    "photo": "/authors/herman-melville.jpg",
    "quote": "It is better to fail in originality than to succeed in imitation."
  },
  {
    "slug": "mary-shelley",
    "name": "Mary Shelley",
    "bio": "Mary Shelley (1797-1851) was an English novelist who created one of the first works of science fiction. She wrote Frankenstein at just 18 years old, forever changing the landscape of literature.",
    "photo": "/authors/mary-shelley.jpg",
    "quote": "Beware; for I am fearless, and therefore powerful."
  },
  {
    "slug": "bram-stoker",
    "name": "Bram Stoker",
    "bio": "Bram Stoker (1847-1912) was an Irish author best known for his Gothic horror novel Dracula, which has spawned countless adaptations and remains a cornerstone of horror fiction.",
    "photo": "/authors/bram-stoker.jpg",
    "quote": "We learn from failure, not from success!"
  },
  {
    "slug": "arthur-conan-doyle",
    "name": "Arthur Conan Doyle",
    "bio": "Sir Arthur Conan Doyle (1859-1930) was a British writer and physician who created the iconic detective Sherlock Holmes. His mystery stories set the standard for the detective fiction genre.",
    "photo": "/authors/arthur-conan-doyle.jpg",
    "quote": "When you have eliminated the impossible, whatever remains, however improbable, must be the truth."
  },
  {
    "slug": "charlotte-bronte",
    "name": "Charlotte Bront\u00eb",
    "bio": "Charlotte Bront\u00eb (1816-1855) was an English novelist and poet, best known for Jane Eyre. Along with her sisters Emily and Anne, she is considered one of the most important authors of the Victorian era.",
    "photo": "/authors/charlotte-bronte.jpg",
    "quote": "I am no bird; and no net ensnares me."
  },
  {
    "slug": "h-g-wells",
    "name": "H.G. Wells",
    "bio": "Herbert George Wells (1866-1946) was an English writer known as the 'father of science fiction.' His imaginative novels anticipated many scientific developments including time travel, alien invasion, and genetic engineering.",
    "photo": "/authors/h-g-wells.jpg",
    "quote": "If we don\u2019t end war, war will end us."
  },
  {
    "slug": "lewis-carroll",
    "name": "Lewis Carroll",
    "bio": "Lewis Carroll (1832-1898) was the pen name of Charles Lutwidge Dodgson, an English author, mathematician, and photographer. His Alice books are among the most quoted and referenced works in English literature.",
    "photo": "/authors/lewis-carroll.jpg",
    "quote": "Imagination is the only weapon in the war against reality."
  },
  {
    "slug": "robert-louis-stevenson",
    "name": "Robert Louis Stevenson",
    "bio": "Robert Louis Stevenson (1850-1894) was a Scottish novelist, essayist, and travel writer. His adventure stories and psychological tales continue to captivate readers across generations.",
    "photo": "/authors/robert-louis-stevenson.jpg",
    "quote": "Don\u2019t judge each day by the harvest you reap but by the seeds that you plant."
  },
  {
    "slug": "f-scott-fitzgerald",
    "name": "F. Scott Fitzgerald",
    "bio": "F. Scott Fitzgerald (1896-1940) was an American novelist and short story writer, widely regarded as one of the greatest writers of the twentieth century. His work defined the spirit of the Jazz Age.",
    "photo": "/authors/f-scott-fitzgerald.jpg",
    "quote": "So we beat on, boats against the current, borne back ceaselessly into the past."
  },
  {
    "slug": "emily-bronte",
    "name": "Emily Bront\u00eb",
    "bio": "Emily Bront\u00eb (1818-1848) was an English novelist and poet best known for her only novel, Wuthering Heights, now considered a classic of English literature despite initial mixed reviews.",
    "photo": "/authors/emily-bronte.jpg",
    "quote": "Whatever our souls are made of, his and mine are the same."
  },
  {
    "slug": "jack-london",
    "name": "Jack London",
    "bio": "Jack London (1876-1916) was an American novelist and journalist known for his adventure fiction set in the wilderness. His vivid storytelling brought the natural world to life for millions of readers.",
    "photo": "/authors/jack-london.jpg",
    "quote": "The proper function of man is to live, not to exist."
  },
  {
    "slug": "edgar-allan-poe",
    "name": "Edgar Allan Poe",
    "bio": "Edgar Allan Poe (1809-1849) was an American writer, poet, and literary critic, considered the inventor of the detective fiction genre. His tales of mystery and the macabre remain influential across all media.",
    "photo": "/authors/edgar-allan-poe.jpg",
    "quote": "All that we see or seem is but a dream within a dream."
  },
  {
    "slug": "walt-whitman",
    "name": "Walt Whitman",
    "bio": "Walt Whitman (1819-1892) was an American poet and essayist whose work Leaves of Grass broke new ground in American literature with its free verse form and celebration of democracy and the human body.",
    "photo": "/authors/walt-whitman.jpg",
    "quote": "I contain multitudes."
  },
  {
    "slug": "l-frank-baum",
    "name": "L. Frank Baum",
    "bio": "L. Frank Baum (1856-1919) was an American author best known for creating the magical Land of Oz. His beloved stories have inspired countless adaptations and continue to enchant readers of all ages.",
    "photo": "/authors/l-frank-baum.jpg",
    "quote": "No thief, however skillful, can rob one of knowledge, and that is why knowledge is the best and safest treasure to acquire."
  },
  {
    "slug": "j-m-barrie",
    "name": "J.M. Barrie",
    "bio": "Sir James Matthew Barrie (1860-1937) was a Scottish novelist and playwright, best known for creating Peter Pan. His timeless tale of the boy who wouldn't grow up has become a cultural touchstone.",
    "photo": "/authors/j-m-barrie.jpg",
    "quote": "All the world is made of faith, and trust, and pixie dust."
  },
  {
    "slug": "henry-david-thoreau",
    "name": "Henry David Thoreau",
    "bio": "Henry David Thoreau (1817-1862) was an American essayist, poet, and philosopher known for his experiment in simple living at Walden Pond. His writings on nature and civil disobedience have influenced generations.",
    "photo": "/authors/henry-david-thoreau.jpg",
    "quote": "Go confidently in the direction of your dreams. Live the life you have imagined."
  },
  {
    "slug": "sun-tzu",
    "name": "Sun Tzu",
    "bio": "Sun Tzu (544-496 BC) was a Chinese military strategist and philosopher, traditionally credited as the author of The Art of War. His teachings on strategy and leadership remain studied worldwide.",
    "photo": "/authors/sun-tzu.jpg",
    "quote": "In the midst of chaos, there is also opportunity."
  },
  {
    "slug": "wilkie-collins",
    "name": "Wilkie Collins",
    "bio": "Wilkie Collins (1824-1889) was an English novelist and playwright known for pioneering the mystery and sensation novel genres. The Moonstone is widely considered the first modern detective novel in English.",
    "photo": "/authors/wilkie-collins.jpg",
    "quote": "The best men are not consistent in good\u2014why should the worst men be consistent in evil?"
  },
  {
    "slug": "daniel-defoe",
    "name": "Daniel Defoe",
    "bio": "Daniel Defoe (1660-1731) was an English trader, writer, and journalist, widely credited with pioneering the English novel. Robinson Crusoe is often called the first English novel and remains a masterpiece of adventure literature.",
    "photo": "/authors/daniel-defoe.jpg",
    "quote": "The soul is placed in the body like a rough diamond, and must be polished, or the luster of it will never appear."
  },
  {
    "slug": "jules-verne",
    "name": "Jules Verne",
    "bio": "Jules Verne (1828-1905) was a French novelist, poet, and playwright who pioneered the science fiction genre. His imaginative tales of exploration and invention anticipated many real-world scientific achievements.",
    "photo": "/authors/jules-verne.jpg",
    "quote": "Anything one man can imagine, other men can make real."
  },
  {
    "slug": "leo-tolstoy",
    "name": "Leo Tolstoy",
    "bio": "Leo Tolstoy (1828-1910) was a Russian writer widely regarded as one of the greatest authors of all time. His epic novels explore themes of love, war, faith, and the meaning of life.",
    "photo": "/authors/leo-tolstoy.jpg",
    "quote": "Everyone thinks of changing the world, but no one thinks of changing himself."
  },
  {
    "slug": "emily-dickinson",
    "name": "Emily Dickinson",
    "bio": "Emily Dickinson (1830-1886) was an American poet known for her innovative use of form and syntax. Though most of her nearly 1,800 poems were published posthumously, she is now regarded as one of America's greatest poets.",
    "photo": "/authors/emily-dickinson.jpg",
    "quote": "I dwell in Possibility."
  },
  {
    "slug": "henry-james",
    "name": "Henry James",
    "bio": "Henry James (1843-1916) was an American-British author regarded as a key transitional figure between literary realism and literary modernism. His novellas and ghost stories remain compelling explorations of consciousness and morality.",
    "photo": "/authors/henry-james.jpg",
    "quote": "It\u2019s time to start living the life you\u2019ve imagined."
  }
]
```

- [ ] **Step 3: Create data/books.json**

Create ~25 public domain books. Each book must have a valid `author` field matching an author slug from `authors.json`:

```json
[
  {
    "slug": "pride-and-prejudice",
    "title": "Pride and Prejudice",
    "author": "jane-austen",
    "description": "A witty and romantic novel following Elizabeth Bennet as she navigates issues of manners, upbringing, morality, and marriage in Georgian England. Austen's masterpiece of social comedy remains as sharp and delightful today as when first published.",
    "genre": ["fiction", "classic", "romance"],
    "publishedYear": 1813,
    "pageCount": 432,
    "coverImage": "/covers/pride-and-prejudice.jpg",
    "isbn": "978-0-14-143951-8",
    "collections": ["staff-picks", "award-winners"],
    "bookOfTheMonth": {
      "month": "April",
      "year": 2026,
      "blurb": "Austen's razor-sharp wit meets timeless romance in this perfect spring read. Our staff unanimously agreed: this is the book that started it all for many of us."
    }
  },
  {
    "slug": "the-great-gatsby",
    "title": "The Great Gatsby",
    "author": "f-scott-fitzgerald",
    "description": "Set in the Jazz Age on Long Island, this novel follows the mysterious millionaire Jay Gatsby and his obsessive pursuit of Daisy Buchanan. A devastating exploration of the American Dream and its discontents.",
    "genre": ["fiction", "classic"],
    "publishedYear": 1925,
    "pageCount": 180,
    "coverImage": "/covers/the-great-gatsby.jpg",
    "isbn": "978-0-7432-7356-5",
    "collections": ["staff-picks", "bestsellers"]
  },
  {
    "slug": "jane-eyre",
    "title": "Jane Eyre",
    "author": "charlotte-bronte",
    "description": "An intense and passionate novel following the orphan Jane Eyre from her miserable childhood through her life as governess at Thornfield Hall, where she falls in love with the brooding Mr. Rochester. A groundbreaking work of feminist literature.",
    "genre": ["fiction", "classic", "romance"],
    "publishedYear": 1847,
    "pageCount": 532,
    "coverImage": "/covers/jane-eyre.jpg",
    "isbn": "978-0-14-144114-6",
    "collections": ["staff-picks", "award-winners"]
  },
  {
    "slug": "wuthering-heights",
    "title": "Wuthering Heights",
    "author": "emily-bronte",
    "description": "A wild and tempestuous tale of the doomed love between Catherine Earnshaw and Heathcliff on the Yorkshire moors. Emily Bront\u00eb's only novel is a masterpiece of passion, revenge, and the destructive power of obsessive love.",
    "genre": ["fiction", "classic", "romance"],
    "publishedYear": 1847,
    "pageCount": 416,
    "coverImage": "/covers/wuthering-heights.jpg",
    "isbn": "978-0-14-143955-6",
    "collections": ["hidden-gems"]
  },
  {
    "slug": "anna-karenina",
    "title": "Anna Karenina",
    "author": "leo-tolstoy",
    "description": "Tolstoy's sweeping epic of love, betrayal, and social change in nineteenth-century Russia. Following the tragic affair of Anna Karenina and Count Vronsky alongside the parallel story of Levin's search for meaning.",
    "genre": ["fiction", "classic", "romance"],
    "publishedYear": 1877,
    "pageCount": 864,
    "coverImage": "/covers/anna-karenina.jpg",
    "isbn": "978-0-14-303500-8",
    "collections": ["award-winners"]
  },
  {
    "slug": "frankenstein",
    "title": "Frankenstein",
    "author": "mary-shelley",
    "description": "The original science fiction masterpiece. Victor Frankenstein's creation of a sentient being from dead tissue raises profound questions about responsibility, ambition, and what it means to be human. Written when Shelley was just eighteen.",
    "genre": ["science-fiction", "horror", "classic"],
    "publishedYear": 1818,
    "pageCount": 280,
    "coverImage": "/covers/frankenstein.jpg",
    "isbn": "978-0-14-143947-1",
    "collections": ["staff-picks", "new-arrivals"]
  },
  {
    "slug": "the-time-machine",
    "title": "The Time Machine",
    "author": "h-g-wells",
    "description": "A Victorian scientist travels to the year 802,701 and discovers humanity has evolved into two distinct species: the gentle Eloi and the sinister Morlocks. Wells' first novel remains a thrilling exploration of class, evolution, and entropy.",
    "genre": ["science-fiction", "classic"],
    "publishedYear": 1895,
    "pageCount": 118,
    "coverImage": "/covers/the-time-machine.jpg",
    "isbn": "978-0-14-143999-0",
    "collections": ["hidden-gems"]
  },
  {
    "slug": "journey-to-the-center-of-the-earth",
    "title": "A Journey to the Center of the Earth",
    "author": "jules-verne",
    "description": "Professor Linden brock discovers a coded manuscript that leads him, his nephew Axel, and their guide Hans on an extraordinary expedition into the interior of the Earth through an Icelandic volcano. A pioneering adventure of science and imagination.",
    "genre": ["science-fiction", "adventure"],
    "publishedYear": 1864,
    "pageCount": 252,
    "coverImage": "/covers/journey-to-the-center-of-the-earth.jpg",
    "isbn": "978-0-14-062083-0",
    "collections": ["seasonal-reads"]
  },
  {
    "slug": "the-war-of-the-worlds",
    "title": "The War of the Worlds",
    "author": "h-g-wells",
    "description": "Martians invade Earth with devastating heat-rays and towering tripods in this gripping tale of alien invasion. Wells' vivid depiction of societal collapse and human resilience pioneered an entire genre of science fiction.",
    "genre": ["science-fiction", "classic"],
    "publishedYear": 1898,
    "pageCount": 192,
    "coverImage": "/covers/the-war-of-the-worlds.jpg",
    "isbn": "978-0-14-144103-0",
    "collections": ["new-arrivals"]
  },
  {
    "slug": "the-hound-of-the-baskervilles",
    "title": "The Hound of the Baskervilles",
    "author": "arthur-conan-doyle",
    "description": "Sherlock Holmes and Dr. Watson investigate the legend of a spectral hound that has haunted the Baskerville family for generations on the misty Dartmoor. Conan Doyle's most famous mystery novel combines detective fiction with Gothic horror.",
    "genre": ["mystery", "classic"],
    "publishedYear": 1902,
    "pageCount": 256,
    "coverImage": "/covers/the-hound-of-the-baskervilles.jpg",
    "isbn": "978-0-14-043786-8",
    "collections": ["bestsellers", "staff-picks"]
  },
  {
    "slug": "the-murders-in-the-rue-morgue",
    "title": "The Murders in the Rue Morgue",
    "author": "edgar-allan-poe",
    "description": "The world's first detective story introduces C. Auguste Dupin, who uses his extraordinary analytical abilities to solve a seemingly impossible double murder in Paris. Poe's tale laid the foundation for all detective fiction to follow.",
    "genre": ["mystery", "classic"],
    "publishedYear": 1841,
    "pageCount": 65,
    "coverImage": "/covers/the-murders-in-the-rue-morgue.jpg",
    "isbn": "978-0-48-629875-3",
    "collections": ["hidden-gems"]
  },
  {
    "slug": "the-moonstone",
    "title": "The Moonstone",
    "author": "wilkie-collins",
    "description": "Often called the first modern detective novel in English, The Moonstone follows the disappearance of a priceless Indian diamond after a birthday celebration. Collins masterfully weaves multiple narrators into a gripping tale of mystery and suspense.",
    "genre": ["mystery", "classic"],
    "publishedYear": 1868,
    "pageCount": 528,
    "coverImage": "/covers/the-moonstone.jpg",
    "isbn": "978-0-14-043408-9",
    "collections": ["hidden-gems"]
  },
  {
    "slug": "dracula",
    "title": "Dracula",
    "author": "bram-stoker",
    "description": "The quintessential vampire novel, told through letters, diary entries, and newspaper clippings. Count Dracula's journey from Transylvania to England and the band of heroes who unite to stop him remains the gold standard of Gothic horror.",
    "genre": ["horror", "classic"],
    "publishedYear": 1897,
    "pageCount": 418,
    "coverImage": "/covers/dracula.jpg",
    "isbn": "978-0-14-143984-6",
    "collections": ["bestsellers", "seasonal-reads"]
  },
  {
    "slug": "dr-jekyll-and-mr-hyde",
    "title": "The Strange Case of Dr Jekyll and Mr Hyde",
    "author": "robert-louis-stevenson",
    "description": "A chilling novella exploring the duality of human nature as the respectable Dr. Jekyll unleashes his dark alter ego, Mr. Hyde. Stevenson's psychological thriller became an instant classic and the phrase 'Jekyll and Hyde' entered the language.",
    "genre": ["horror", "classic"],
    "publishedYear": 1886,
    "pageCount": 96,
    "coverImage": "/covers/dr-jekyll-and-mr-hyde.jpg",
    "isbn": "978-0-14-143973-0",
    "collections": ["new-arrivals"]
  },
  {
    "slug": "the-turn-of-the-screw",
    "title": "The Turn of the Screw",
    "author": "henry-james",
    "description": "A governess at a remote estate becomes convinced that two ghostly figures are corrupting her young charges. James's ambiguous ghost story remains one of the most debated works in English literature: supernatural horror or psychological study?",
    "genre": ["horror", "classic"],
    "publishedYear": 1898,
    "pageCount": 96,
    "coverImage": "/covers/the-turn-of-the-screw.jpg",
    "isbn": "978-0-14-143977-8",
    "collections": ["hidden-gems"]
  },
  {
    "slug": "moby-dick",
    "title": "Moby Dick",
    "author": "herman-melville",
    "description": "Captain Ahab's obsessive quest to destroy the great white whale that maimed him. Melville's epic combines high-seas adventure with profound philosophical meditation on obsession, nature, fate, and the limits of human knowledge.",
    "genre": ["adventure", "classic"],
    "publishedYear": 1851,
    "pageCount": 720,
    "coverImage": "/covers/moby-dick.jpg",
    "isbn": "978-0-14-243724-7",
    "collections": ["award-winners", "staff-picks"]
  },
  {
    "slug": "treasure-island",
    "title": "Treasure Island",
    "author": "robert-louis-stevenson",
    "description": "Young Jim Hawkins discovers a treasure map and sets sail on a perilous voyage with the charismatic but treacherous Long John Silver. The adventure novel that defined the pirate genre and gave us the enduring image of buried treasure and the Jolly Roger.",
    "genre": ["adventure", "children"],
    "publishedYear": 1883,
    "pageCount": 311,
    "coverImage": "/covers/treasure-island.jpg",
    "isbn": "978-0-14-143761-3",
    "collections": ["bestsellers"]
  },
  {
    "slug": "the-call-of-the-wild",
    "title": "The Call of the Wild",
    "author": "jack-london",
    "description": "A domesticated dog named Buck is stolen and sold into service as a sled dog in the Yukon during the Klondike Gold Rush. London's visceral tale of survival and primal instinct is a masterpiece of adventure literature.",
    "genre": ["adventure", "classic"],
    "publishedYear": 1903,
    "pageCount": 232,
    "coverImage": "/covers/the-call-of-the-wild.jpg",
    "isbn": "978-0-14-018705-0",
    "collections": ["new-arrivals", "staff-picks"]
  },
  {
    "slug": "robinson-crusoe",
    "title": "Robinson Crusoe",
    "author": "daniel-defoe",
    "description": "Shipwrecked and alone on an uninhabited island, Robinson Crusoe must use his ingenuity to survive for nearly three decades. Often called the first English novel, Defoe's story of isolation and resilience has inspired countless survival narratives.",
    "genre": ["adventure", "classic"],
    "publishedYear": 1719,
    "pageCount": 320,
    "coverImage": "/covers/robinson-crusoe.jpg",
    "isbn": "978-0-14-143982-2",
    "collections": ["seasonal-reads"]
  },
  {
    "slug": "leaves-of-grass",
    "title": "Leaves of Grass",
    "author": "walt-whitman",
    "description": "Whitman's revolutionary poetry collection celebrates the self, nature, democracy, and the American experience with unprecedented frankness and lyrical power. First self-published in 1855, it was continually revised and expanded throughout his life.",
    "genre": ["poetry", "classic"],
    "publishedYear": 1855,
    "pageCount": 448,
    "coverImage": "/covers/leaves-of-grass.jpg",
    "isbn": "978-0-14-042199-7",
    "collections": ["hidden-gems"]
  },
  {
    "slug": "collected-poems-emily-dickinson",
    "title": "The Collected Poems of Emily Dickinson",
    "author": "emily-dickinson",
    "description": "Nearly 1,800 poems of startling originality, covering themes of death, immortality, nature, and love. Dickinson's compressed, enigmatic style broke every convention of her time and created a new language for American poetry.",
    "genre": ["poetry", "classic"],
    "publishedYear": 1890,
    "pageCount": 640,
    "coverImage": "/covers/collected-poems-emily-dickinson.jpg",
    "isbn": "978-0-316-18413-3",
    "collections": ["award-winners"]
  },
  {
    "slug": "alices-adventures-in-wonderland",
    "title": "Alice's Adventures in Wonderland",
    "author": "lewis-carroll",
    "description": "Alice tumbles down a rabbit hole into a fantastical world of talking animals, mad tea parties, and impossible logic. Carroll's beloved masterpiece of nonsense literature delights children while offering sophisticated wordplay and satire for adults.",
    "genre": ["children", "classic", "fantasy"],
    "publishedYear": 1865,
    "pageCount": 272,
    "coverImage": "/covers/alices-adventures-in-wonderland.jpg",
    "isbn": "978-0-14-143976-1",
    "collections": ["bestsellers", "staff-picks"]
  },
  {
    "slug": "the-wonderful-wizard-of-oz",
    "title": "The Wonderful Wizard of Oz",
    "author": "l-frank-baum",
    "description": "Dorothy and her dog Toto are swept by a tornado from Kansas to the magical Land of Oz, where they embark on a journey to the Emerald City. Baum's enchanting fairy tale became the foundation of an enduring American mythology.",
    "genre": ["children", "classic", "fantasy"],
    "publishedYear": 1900,
    "pageCount": 259,
    "coverImage": "/covers/the-wonderful-wizard-of-oz.jpg",
    "isbn": "978-0-14-118108-5",
    "collections": ["bestsellers"]
  },
  {
    "slug": "peter-pan",
    "title": "Peter Pan",
    "author": "j-m-barrie",
    "description": "The Darling children fly with Peter Pan to Neverland, where they encounter pirates, mermaids, and the infamous Captain Hook. Barrie's timeless fantasy about the boy who never grows up explores the bittersweet tension between childhood and adulthood.",
    "genre": ["children", "classic", "fantasy"],
    "publishedYear": 1911,
    "pageCount": 240,
    "coverImage": "/covers/peter-pan.jpg",
    "isbn": "978-0-14-143658-6",
    "collections": ["new-arrivals"]
  },
  {
    "slug": "walden",
    "title": "Walden",
    "author": "henry-david-thoreau",
    "description": "Thoreau's account of two years spent living simply in a cabin near Walden Pond. Part memoir, part philosophical treatise, this masterwork of American literature offers a radical vision of self-reliance, simplicity, and communion with nature.",
    "genre": ["non-fiction", "philosophy", "classic"],
    "publishedYear": 1854,
    "pageCount": 352,
    "coverImage": "/covers/walden.jpg",
    "isbn": "978-0-14-243710-0",
    "collections": ["staff-picks", "hidden-gems"]
  },
  {
    "slug": "the-art-of-war",
    "title": "The Art of War",
    "author": "sun-tzu",
    "description": "The most influential treatise on military strategy ever written. Sun Tzu's ancient wisdom on conflict, leadership, and tactical thinking has been applied far beyond the battlefield to business, politics, sports, and everyday life.",
    "genre": ["non-fiction", "philosophy", "classic"],
    "publishedYear": -500,
    "pageCount": 128,
    "coverImage": "/covers/the-art-of-war.jpg",
    "isbn": "978-0-14-044555-9",
    "collections": ["bestsellers", "seasonal-reads"]
  }
]
```

- [ ] **Step 4: Create data/collections.json**

```json
[
  {
    "slug": "staff-picks",
    "name": "Staff Picks",
    "description": "Hand-selected favorites from the ACME Co. team. These are the books we press into the hands of every friend, family member, and unsuspecting stranger who walks through our doors.",
    "icon": "Heart"
  },
  {
    "slug": "new-arrivals",
    "name": "New Arrivals",
    "description": "Fresh additions to our shelves. Just because these books are centuries old doesn't mean they can't be new to us (and maybe to you too).",
    "icon": "Sparkles"
  },
  {
    "slug": "bestsellers",
    "name": "Bestsellers",
    "description": "The books flying off our shelves fastest. Timeless titles that readers keep coming back to, generation after generation.",
    "icon": "TrendingUp"
  },
  {
    "slug": "award-winners",
    "name": "Award Winners",
    "description": "Books that have stood the test of time and earned recognition as some of the finest works ever written. Literary excellence at its peak.",
    "icon": "Trophy"
  },
  {
    "slug": "hidden-gems",
    "name": "Hidden Gems",
    "description": "Underappreciated masterpieces that deserve more love. These books might not be the first ones you think of, but they'll stay with you long after the last page.",
    "icon": "Gem"
  },
  {
    "slug": "seasonal-reads",
    "name": "Seasonal Reads",
    "description": "Perfect picks for the current season. Whether you're reading on the beach or by the fireplace, we've got you covered.",
    "icon": "Sun"
  }
]
```

- [ ] **Step 5: Create data/events.json**

```json
[
  {
    "slug": "austen-book-club",
    "title": "Jane Austen Book Club: Pride and Prejudice",
    "date": "2026-04-15T18:30:00",
    "description": "Join us for a lively discussion of Austen's most beloved novel. Bring your favorite Mr. Darcy moments and your hottest takes on the Bennet family. Tea and scones provided.",
    "location": "downtown",
    "type": "bookclub"
  },
  {
    "slug": "gothic-horror-night",
    "title": "Gothic Horror Reading Night",
    "date": "2026-04-22T19:00:00",
    "description": "An evening of dramatic readings from Dracula, Frankenstein, and The Turn of the Screw. Candles, atmosphere, and chills guaranteed. Not recommended for the faint of heart.",
    "location": "riverside",
    "type": "reading"
  },
  {
    "slug": "adventure-authors-panel",
    "title": "Great Adventures: A Panel Discussion",
    "date": "2026-05-03T14:00:00",
    "description": "Our staff discusses the adventure novels that shaped the genre — from Robinson Crusoe to The Call of the Wild. Interactive audience Q&A included.",
    "location": "downtown",
    "type": "reading"
  },
  {
    "slug": "poetry-open-mic",
    "title": "Poetry Open Mic: Whitman & Dickinson",
    "date": "2026-05-10T17:00:00",
    "description": "Read your favorite poems by Whitman, Dickinson, or share your own original work inspired by the greats. All skill levels welcome. Sign-up starts at 4:30 PM.",
    "location": "parkside",
    "type": "workshop"
  },
  {
    "slug": "mystery-night",
    "title": "Mystery Night: Solve the Case",
    "date": "2026-05-17T19:00:00",
    "description": "Put your detective skills to the test in our interactive mystery event. Teams will work through clues inspired by Sherlock Holmes and Auguste Dupin. Prizes for the first team to crack the case!",
    "location": "downtown",
    "type": "workshop"
  },
  {
    "slug": "childrens-story-hour",
    "title": "Children's Story Hour: Wonderland Edition",
    "date": "2026-05-24T10:00:00",
    "description": "A magical morning of readings from Alice in Wonderland, Peter Pan, and The Wizard of Oz. Costumes encouraged! Crafts and activities for ages 4-10.",
    "location": "parkside",
    "type": "reading"
  }
]
```

- [ ] **Step 6: Create data/locations.json**

```json
[
  {
    "slug": "downtown",
    "name": "ACME Downtown",
    "address": "742 Evergreen Terrace, Suite 100",
    "city": "Bookville, CA 90210",
    "hours": "Mon-Sat: 9am-9pm, Sun: 10am-6pm",
    "phone": "(555) 123-4567"
  },
  {
    "slug": "riverside",
    "name": "ACME Riverside",
    "address": "1600 Pennsylvania Ave NW",
    "city": "Bookville, CA 90211",
    "hours": "Mon-Fri: 10am-8pm, Sat-Sun: 10am-6pm",
    "phone": "(555) 234-5678"
  },
  {
    "slug": "parkside",
    "name": "ACME Parkside",
    "address": "221B Baker Street",
    "city": "Bookville, CA 90212",
    "hours": "Daily: 8am-10pm",
    "phone": "(555) 345-6789"
  }
]
```

- [ ] **Step 7: Create data/faq.json**

```json
[
  {
    "question": "What are your store hours?",
    "answer": "Hours vary by location. Our Downtown store is open Mon-Sat 9am-9pm and Sun 10am-6pm. Riverside is open Mon-Fri 10am-8pm and Sat-Sun 10am-6pm. Parkside is open daily 8am-10pm."
  },
  {
    "question": "Do you offer online ordering?",
    "answer": "We're currently a browse-and-discover experience! Visit any of our three locations to pick up your next great read. We believe there's nothing quite like holding a book in your hands before you buy it."
  },
  {
    "question": "How do I join a book club?",
    "answer": "Just show up! Our book clubs are free and open to everyone. Check our Events page for upcoming meetings. No registration required — just bring your enthusiasm and your copy of the book."
  },
  {
    "question": "Do you host private events?",
    "answer": "Yes! All three locations are available for private events including book launches, author readings, corporate team-building, and birthday parties. Contact us for availability and pricing."
  },
  {
    "question": "Can I suggest a book for the store?",
    "answer": "Absolutely! We love hearing from our community. Use the contact form or talk to any staff member. If we add your suggestion to our collection, you'll get a 10% discount on your next purchase."
  },
  {
    "question": "Do you buy used books?",
    "answer": "We accept gently used books in good condition at our Downtown location. Bring them in during regular hours and our staff will assess them. We offer store credit for accepted titles."
  },
  {
    "question": "Is there a loyalty program?",
    "answer": "Yes! Our ACME Readers Club is free to join. Earn a stamp for every book you purchase, and after 10 stamps, your next book is on us. Ask any cashier to get started."
  },
  {
    "question": "Do you offer gift cards?",
    "answer": "Gift cards are available in any amount at all three locations. They never expire and can be used at any ACME Co. Bookstore. The perfect gift for the reader in your life!"
  }
]
```

- [ ] **Step 8: Create blog MDX posts**

Create `data/blog/welcome-to-acme.mdx`:

```mdx
---
title: "Welcome to ACME Co. Bookstore"
date: "2026-03-15"
excerpt: "We're thrilled to open our doors (and our website) to book lovers everywhere. Here's what makes ACME Co. special."
author: "The ACME Team"
tags: ["announcements", "community"]
---

# Welcome to ACME Co. Bookstore

We started ACME Co. with a simple belief: every neighborhood deserves a great bookstore. A place where you can lose yourself in the shelves, discover something unexpected, and leave with a story that changes the way you see the world.

## What Makes Us Different

We're not trying to stock every book ever printed. Instead, we curate our collection carefully, focusing on timeless works that have earned their place on the shelf. From the classics that shaped literature to hidden gems that deserve more readers, every book in our store is here for a reason.

## Our Three Locations

Whether you're in Downtown, Riverside, or Parkside, you'll find the same warm welcome and carefully curated shelves. Each location has its own personality — Downtown is our flagship with the biggest collection, Riverside is cozy and perfect for a rainy afternoon, and Parkside has the best coffee in town.

## Join the Community

We host book clubs, author readings, workshops, and more. Check our Events page for what's coming up. And sign up for our newsletter to get weekly recommendations delivered straight to your inbox.

We can't wait to help you find your next favorite book.
```

Create `data/blog/summer-reading-list.mdx`:

```mdx
---
title: "The Ultimate Summer Reading List"
date: "2026-03-28"
excerpt: "Sun, sand, and stories — our staff picked the perfect books for your summer adventures."
author: "The ACME Team"
tags: ["recommendations", "seasonal"]
---

# The Ultimate Summer Reading List

Summer is almost here, and we've put together the perfect reading list for long days at the beach, lazy afternoons in the hammock, or those quiet evenings on the porch.

## For Adventure Seekers

**Treasure Island** by Robert Louis Stevenson — Nothing says summer like pirates, treasure maps, and high-seas adventure. Pack this one for your next beach trip.

**The Call of the Wild** by Jack London — If your summer plans include anything outdoors, this visceral tale of survival in the Yukon will make you appreciate both the wild and the comfort of your campsite.

## For the Thoughtful Reader

**Walden** by Henry David Thoreau — Slow down and reconnect with nature through Thoreau's timeless reflections on simple living. Best enjoyed near actual water.

**Leaves of Grass** by Walt Whitman — Poetry and summer go together like lemonade and sunshine. Whitman's celebration of life and nature is pure summer energy.

## For Mystery Lovers

**The Moonstone** by Wilkie Collins — A sparkling diamond, a country estate, and a mystery that will keep you turning pages until the sun goes down.

## For Young Readers

**Alice's Adventures in Wonderland** by Lewis Carroll — A fantastical journey that's perfect for reading aloud with the kids (or by yourself — we won't judge).

Happy reading!
```

Create `data/blog/behind-the-shelves.mdx`:

```mdx
---
title: "Behind the Shelves: How We Curate Our Collection"
date: "2026-04-01"
excerpt: "Ever wonder how books end up on our shelves? Here's a peek behind the curtain at our curation process."
author: "The ACME Team"
tags: ["behind-the-scenes", "curation"]
---

# Behind the Shelves: How We Curate Our Collection

At ACME Co., we don't just stock books — we curate them. Every title on our shelves has been read, discussed, and championed by at least one member of our team. Here's how we decide what makes the cut.

## The Selection Process

It starts with a simple question: **Is this a book we'd recommend to a friend?** If the answer isn't an enthusiastic yes, it doesn't make it to the shelf.

Our team meets weekly to discuss potential additions. We consider the author's impact, the book's cultural significance, reader feedback, and most importantly, whether it tells a story worth telling.

## Staff Picks

Our Staff Picks collection is the most personal section of the store. These are the books that changed us — the ones we've read multiple times, bought for friends, and quoted at dinner parties. When you see that Staff Picks tag, you know someone on our team is personally vouching for it.

## Hidden Gems

Some of our favorite books to recommend are the ones most people haven't heard of. Our Hidden Gems collection is dedicated to brilliant works that deserve a wider audience. These are the books that surprise you.

## Always Evolving

Our collection isn't static. We regularly rotate our seasonal reads, update our bestsellers based on what customers are loving, and keep our eyes open for the next great addition. If you have a suggestion, we'd love to hear it.
```

- [ ] **Step 9: Commit seed data**

```bash
git add data/ && git commit -m "feat: add seed data — 25 books, authors, events, locations, collections, FAQ, blog posts"
```

---

### Task 5: Data Access Layer

**Files:**
- Create: `lib/data.ts`

- [ ] **Step 1: Create lib/data.ts with all data access functions**

```typescript
import { promises as fs } from "fs"
import path from "path"
import type {
  Book,
  Author,
  StoreEvent,
  Location,
  Collection,
  FAQEntry,
  BlogPostMeta,
  PaginatedBooks,
  BookSearchFilters,
} from "./types"

const dataDir = path.join(process.cwd(), "data")

function parseJsonArray<T>(raw: string): T[] {
  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed)) {
    throw new Error("Expected JSON array")
  }
  return parsed as T[]
}

async function readJsonFile<T>(filename: string): Promise<T[]> {
  const filePath = path.join(dataDir, filename)
  const raw = await fs.readFile(filePath, "utf-8")
  return parseJsonArray<T>(raw)
}

// --- Books ---

export async function getBooks(): Promise<Book[]> {
  return readJsonFile<Book>("books.json")
}

export async function getBookBySlug(slug: string): Promise<Book | undefined> {
  const books = await getBooks()
  return books.find((b) => b.slug === slug)
}

export async function getBooksByGenre(genre: string): Promise<Book[]> {
  const books = await getBooks()
  return books.filter((b) => b.genre.includes(genre))
}

export async function getBooksByCollection(collection: string): Promise<Book[]> {
  const books = await getBooks()
  return books.filter((b) => b.collections.includes(collection))
}

export async function searchBooks(
  query: string,
  filters: BookSearchFilters = {}
): Promise<PaginatedBooks> {
  const { genre, sort = "title", page = 1, limit = 12 } = filters
  const allBooks = await getBooks()
  const authors = await getAuthors()

  const authorNameMap = new Map(authors.map((a) => [a.slug, a.name.toLowerCase()]))

  let filtered = allBooks

  if (query) {
    const q = query.toLowerCase()
    filtered = filtered.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        (authorNameMap.get(b.author) ?? "").includes(q) ||
        b.description.toLowerCase().includes(q)
    )
  }

  if (genre) {
    filtered = filtered.filter((b) => b.genre.includes(genre))
  }

  if (sort === "title") {
    filtered.sort((a, b) => a.title.localeCompare(b.title))
  } else if (sort === "date") {
    filtered.sort((a, b) => b.publishedYear - a.publishedYear)
  }

  const total = filtered.length
  const totalPages = Math.ceil(total / limit)
  const start = (page - 1) * limit
  const books = filtered.slice(start, start + limit)

  return { books, total, page, totalPages }
}

export async function getGenres(): Promise<string[]> {
  const books = await getBooks()
  const genres = new Set<string>()
  for (const book of books) {
    for (const genre of book.genre) {
      genres.add(genre)
    }
  }
  return Array.from(genres).sort()
}

export async function getBookOfTheMonth(): Promise<Book | undefined> {
  const books = await getBooks()
  return books.find((b) => b.bookOfTheMonth !== undefined)
}

// --- Authors ---

export async function getAuthors(): Promise<Author[]> {
  return readJsonFile<Author>("authors.json")
}

export async function getAuthorBySlug(slug: string): Promise<Author | undefined> {
  const authors = await getAuthors()
  return authors.find((a) => a.slug === slug)
}

// --- Events ---

export async function getEvents(): Promise<StoreEvent[]> {
  const events = await readJsonFile<StoreEvent>("events.json")
  return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

// --- Locations ---

export async function getLocations(): Promise<Location[]> {
  return readJsonFile<Location>("locations.json")
}

// --- Collections ---

export async function getCollections(): Promise<Collection[]> {
  return readJsonFile<Collection>("collections.json")
}

export async function getCollectionBySlug(slug: string): Promise<Collection | undefined> {
  const collections = await getCollections()
  return collections.find((c) => c.slug === slug)
}

// --- FAQ ---

export async function getFAQ(): Promise<FAQEntry[]> {
  return readJsonFile<FAQEntry>("faq.json")
}

// --- Blog ---

export async function getBlogPosts(): Promise<BlogPostMeta[]> {
  const blogDir = path.join(dataDir, "blog")
  const files = await fs.readdir(blogDir)
  const mdxFiles = files.filter((f) => f.endsWith(".mdx"))

  const posts: BlogPostMeta[] = []

  for (const file of mdxFiles) {
    const raw = await fs.readFile(path.join(blogDir, file), "utf-8")
    const frontmatterMatch = raw.match(/^---\n([\s\S]*?)\n---/)
    if (!frontmatterMatch) continue

    const frontmatter = frontmatterMatch[1]
    const slug = file.replace(/\.mdx$/, "")

    const get = (key: string): string => {
      const match = frontmatter.match(new RegExp(`^${key}:\\s*"?(.*?)"?$`, "m"))
      return match ? match[1].replace(/^"|"$/g, "") : ""
    }

    const getArray = (key: string): string[] => {
      const match = frontmatter.match(new RegExp(`^${key}:\\s*\\[(.*)\\]`, "m"))
      if (!match) return []
      return match[1].split(",").map((s) => s.trim().replace(/^"|"$/g, ""))
    }

    posts.push({
      slug,
      title: get("title"),
      date: get("date"),
      excerpt: get("excerpt"),
      author: get("author"),
      tags: getArray("tags"),
    })
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getBlogPostBySlug(
  slug: string
): Promise<{ meta: BlogPostMeta; content: string } | undefined> {
  const blogDir = path.join(dataDir, "blog")
  const filePath = path.join(blogDir, `${slug}.mdx`)

  try {
    const raw = await fs.readFile(filePath, "utf-8")
    const frontmatterMatch = raw.match(/^---\n([\s\S]*?)\n---/)
    if (!frontmatterMatch) return undefined

    const frontmatter = frontmatterMatch[1]
    const content = raw.slice(frontmatterMatch[0].length).trim()

    const get = (key: string): string => {
      const match = frontmatter.match(new RegExp(`^${key}:\\s*"?(.*?)"?$`, "m"))
      return match ? match[1].replace(/^"|"$/g, "") : ""
    }

    const getArray = (key: string): string[] => {
      const match = frontmatter.match(new RegExp(`^${key}:\\s*\\[(.*)\\]`, "m"))
      if (!match) return []
      return match[1].split(",").map((s) => s.trim().replace(/^"|"$/g, ""))
    }

    const meta: BlogPostMeta = {
      slug,
      title: get("title"),
      date: get("date"),
      excerpt: get("excerpt"),
      author: get("author"),
      tags: getArray("tags"),
    }

    return { meta, content }
  } catch {
    return undefined
  }
}
```

- [ ] **Step 2: Verify data access compiles**

```bash
pnpm exec tsc --noEmit
```

Expected: No type errors.

- [ ] **Step 3: Commit**

```bash
git add lib/data.ts && git commit -m "feat: add typed data access layer for all content"
```

---

## Phase 2: Layout Shell

### Task 6: Root Layout, Navigation, Footer

**Files:**
- Create: `components/site-nav.tsx`
- Create: `components/footer.tsx`
- Create: `components/theme-toggle.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create components/theme-toggle.tsx**

```tsx
"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  )
}
```

- [ ] **Step 2: Create components/site-nav.tsx**

Build a responsive navigation with:
- Logo/brand on the left ("ACME Co. Bookstore" in Lora font)
- Nav links: Books, Collections, Authors, Blog, Events, About
- "Books" link has dropdown for Browse All + genres
- Theme toggle on the right
- Mobile: hamburger → Sheet drawer with all links

Use shadcn `NavigationMenu` for desktop, `Sheet` for mobile. Mark as `"use client"` since it uses Sheet state.

```tsx
"use client"

import Link from "next/link"
import { useState } from "react"
import { BookOpen, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { href: "/books", label: "Books" },
  { href: "/collections", label: "Collections" },
  { href: "/blog", label: "Blog" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="font-heading text-xl font-bold">ACME Co.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile nav */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle className="font-heading">Menu</SheetTitle>
              <nav className="mt-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
```

- [ ] **Step 3: Create components/footer.tsx**

```tsx
import Link from "next/link"
import { BookOpen } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const footerLinks = {
  browse: [
    { href: "/books", label: "All Books" },
    { href: "/collections", label: "Collections" },
    { href: "/blog", label: "Blog" },
    { href: "/events", label: "Events" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/locations", label: "Locations" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="font-heading text-xl font-bold">ACME Co. Bookstore</span>
            </Link>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Your neighborhood bookstore, reimagined. Curated collections of timeless
              classics and hidden gems, three cozy locations, and a community of book lovers.
            </p>
          </div>

          {/* Browse links */}
          <div>
            <h3 className="font-heading text-sm font-semibold">Browse</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.browse.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="font-heading text-sm font-semibold">Company</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} ACME Co. Bookstore. A demo by{" "}
          <a
            href="https://sitemarks.ai"
            className="underline hover:text-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sitemarks AI, Inc.
          </a>
        </p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 4: Update app/layout.tsx with fonts, nav, footer, and theme provider**

```tsx
import type { Metadata } from "next"
import { Lora } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { SiteNav } from "@/components/site-nav"
import { Footer } from "@/components/footer"
import "./globals.css"

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "ACME Co. Bookstore",
    template: "%s | ACME Co. Bookstore",
  },
  description:
    "Your neighborhood bookstore, reimagined. Curated collections of timeless classics and hidden gems.",
  openGraph: {
    title: "ACME Co. Bookstore",
    description:
      "Your neighborhood bookstore, reimagined. Curated collections of timeless classics and hidden gems.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${lora.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-svh flex-col">
            <SiteNav />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 5: Replace app/page.tsx with a placeholder homepage**

```tsx
export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <h1 className="font-heading text-5xl font-bold tracking-tight">
        ACME Co. Bookstore
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Your neighborhood bookstore, reimagined.
      </p>
    </div>
  )
}
```

- [ ] **Step 6: Verify layout renders**

```bash
pnpm dev
```

Open localhost:3000. Verify: warm cream background, SiteNav with orange logo, footer with links, heading in Lora serif font. Stop dev server.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: add root layout with SiteNav, Footer, theme provider, and dark mode toggle"
```

---

## Phase 3: Shared Components

### Task 7: PageHeader, BookCard, BookGrid

**Files:**
- Create: `components/page-header.tsx`
- Create: `components/book-card.tsx`
- Create: `components/book-grid.tsx`

- [ ] **Step 1: Create components/page-header.tsx**

```tsx
interface PageHeaderProps {
  title: string
  subtitle?: string
  breadcrumbs?: { label: string; href: string }[]
}

import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function PageHeader({ title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="border-b bg-muted/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.href} className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3" />
                <Link href={crumb.href} className="hover:text-primary">
                  {crumb.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        <h1 className="font-heading text-4xl font-bold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mt-2 text-lg text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create components/book-card.tsx**

```tsx
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Book } from "@/lib/types"

interface BookCardProps {
  book: Book
  authorName?: string
}

export function BookCard({ book, authorName }: BookCardProps) {
  return (
    <Link href={`/books/${book.slug}`}>
      <Card className="group h-full overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-muted">
          <Image
            src={book.coverImage}
            alt={`Cover of ${book.title}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-heading text-base font-semibold leading-tight line-clamp-2">
            {book.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {authorName ?? book.author}
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {book.genre.slice(0, 2).map((g) => (
              <Badge key={g} variant="secondary" className="text-xs">
                {g}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
```

- [ ] **Step 3: Create components/book-grid.tsx**

```tsx
import { Skeleton } from "@/components/ui/skeleton"
import { BookCard } from "@/components/book-card"
import type { Book, Author } from "@/lib/types"

interface BookGridProps {
  books: Book[]
  authors: Author[]
}

export function BookGrid({ books, authors }: BookGridProps) {
  const authorMap = new Map(authors.map((a) => [a.slug, a.name]))

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
      {books.map((book) => (
        <BookCard
          key={book.slug}
          book={book}
          authorName={authorMap.get(book.author)}
        />
      ))}
    </div>
  )
}

export function BookGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="aspect-[2/3] w-full rounded-lg" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add components/page-header.tsx components/book-card.tsx components/book-grid.tsx && git commit -m "feat: add PageHeader, BookCard, and BookGrid components"
```

---

### Task 8: CategoryCard, EventCard, AuthorCard, TestimonialCard

**Files:**
- Create: `components/category-card.tsx`
- Create: `components/event-card.tsx`
- Create: `components/author-card.tsx`
- Create: `components/testimonial-card.tsx`

- [ ] **Step 1: Create components/category-card.tsx**

```tsx
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import {
  BookOpen, Wand2, Search, Skull, Compass, Feather, Baby, Brain,
} from "lucide-react"

const genreIcons: Record<string, React.ElementType> = {
  fiction: BookOpen,
  classic: BookOpen,
  romance: BookOpen,
  "science-fiction": Wand2,
  fantasy: Wand2,
  mystery: Search,
  horror: Skull,
  adventure: Compass,
  poetry: Feather,
  children: Baby,
  "non-fiction": Brain,
  philosophy: Brain,
}

interface CategoryCardProps {
  genre: string
  count: number
}

export function CategoryCard({ genre, count }: CategoryCardProps) {
  const Icon = genreIcons[genre] ?? BookOpen
  const displayName = genre
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")

  return (
    <Link href={`/books/category/${genre}`}>
      <Card className="group transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:border-primary/50">
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-heading font-semibold">{displayName}</h3>
            <p className="text-sm text-muted-foreground">
              {count} {count === 1 ? "book" : "books"}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
```

- [ ] **Step 2: Create components/event-card.tsx**

```tsx
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"
import type { StoreEvent } from "@/lib/types"

interface EventCardProps {
  event: StoreEvent
  locationName?: string
}

const eventTypeColors: Record<string, string> = {
  reading: "bg-primary/10 text-primary",
  signing: "bg-secondary/10 text-secondary",
  bookclub: "bg-accent/10 text-accent",
  workshop: "bg-destructive/10 text-destructive",
}

export function EventCard({ event, locationName }: EventCardProps) {
  const date = new Date(event.date)
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })
  const formattedTime = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <Card className="transition-all duration-300 hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <Badge
              variant="outline"
              className={eventTypeColors[event.type] ?? ""}
            >
              {event.type}
            </Badge>
            <h3 className="mt-2 font-heading text-lg font-semibold">
              {event.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {event.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formattedDate} at {formattedTime}
              </span>
              {locationName && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {locationName}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 3: Create components/author-card.tsx**

```tsx
import Link from "next/link"
import Image from "next/image"
import type { Author } from "@/lib/types"

interface AuthorCardProps {
  author: Author
  bookCount: number
}

export function AuthorCard({ author, bookCount }: AuthorCardProps) {
  return (
    <Link
      href={`/authors/${author.slug}`}
      className="group flex flex-col items-center text-center"
    >
      <div className="relative h-24 w-24 overflow-hidden rounded-full bg-muted ring-2 ring-transparent transition-all group-hover:ring-primary">
        <Image
          src={author.photo}
          alt={author.name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>
      <h3 className="mt-3 font-heading text-sm font-semibold">{author.name}</h3>
      <p className="text-xs text-muted-foreground">
        {bookCount} {bookCount === 1 ? "book" : "books"}
      </p>
    </Link>
  )
}
```

- [ ] **Step 4: Create components/testimonial-card.tsx**

```tsx
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
}

export function TestimonialCard({ quote, author, role }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <Quote className="h-8 w-8 text-primary/30" />
        <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <div className="mt-4">
          <p className="font-heading text-sm font-semibold">{author}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 5: Commit**

```bash
git add components/category-card.tsx components/event-card.tsx components/author-card.tsx components/testimonial-card.tsx && git commit -m "feat: add CategoryCard, EventCard, AuthorCard, and TestimonialCard components"
```

---

### Task 9: HeroSection, BookOfTheMonth, NewsletterForm

**Files:**
- Create: `components/hero-section.tsx`
- Create: `components/book-of-the-month.tsx`
- Create: `components/newsletter-form.tsx`

- [ ] **Step 1: Create components/hero-section.tsx**

```tsx
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl">
            Your neighborhood bookstore,{" "}
            <span className="text-primary">reimagined</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Curated collections of timeless classics and hidden gems across three
            cozy locations. Discover your next favorite book with ACME Co.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/books">
                Browse Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/collections">Curated Lists</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create components/book-of-the-month.tsx**

```tsx
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import type { Book } from "@/lib/types"

interface BookOfTheMonthProps {
  book: Book
  authorName: string
}

export function BookOfTheMonth({ book, authorName }: BookOfTheMonthProps) {
  if (!book.bookOfTheMonth) return null

  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-2">
          <Star className="h-5 w-5 text-primary" />
          <h2 className="font-heading text-2xl font-bold">Book of the Month</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-[200px_1fr] lg:grid-cols-[250px_1fr]">
          <Link href={`/books/${book.slug}`} className="group">
            <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted shadow-lg transition-transform group-hover:scale-[1.02]">
              <Image
                src={book.coverImage}
                alt={`Cover of ${book.title}`}
                fill
                className="object-cover"
                sizes="250px"
              />
            </div>
          </Link>
          <div className="flex flex-col justify-center">
            <Badge className="w-fit">
              {book.bookOfTheMonth.month} {book.bookOfTheMonth.year}
            </Badge>
            <h3 className="mt-3 font-heading text-3xl font-bold">
              <Link href={`/books/${book.slug}`} className="hover:text-primary">
                {book.title}
              </Link>
            </h3>
            <p className="mt-1 text-lg text-muted-foreground">
              by{" "}
              <Link
                href={`/authors/${book.author}`}
                className="underline hover:text-primary"
              >
                {authorName}
              </Link>
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {book.bookOfTheMonth.blurb}
            </p>
            <div className="mt-6">
              <Button asChild>
                <Link href={`/books/${book.slug}`}>Read More</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create components/newsletter-form.tsx**

```tsx
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mail, CheckCircle } from "lucide-react"

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="bg-primary/5 py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <Mail className="mx-auto h-10 w-10 text-primary" />
        <h2 className="mt-4 font-heading text-2xl font-bold">Get bookish with us</h2>
        <p className="mt-2 text-muted-foreground">
          Weekly recommendations, event updates, and behind-the-scenes stories
          delivered to your inbox.
        </p>
        {submitted ? (
          <div className="mt-6 flex items-center justify-center gap-2 text-primary">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">You&apos;re in! Check your inbox soon.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-md gap-2"
          >
            <Input
              type="email"
              placeholder="your@email.com"
              required
              className="flex-1"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        )}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add components/hero-section.tsx components/book-of-the-month.tsx components/newsletter-form.tsx && git commit -m "feat: add HeroSection, BookOfTheMonth, and NewsletterForm components"
```

---

## Phase 4: Pages

### Task 10: API Routes

**Files:**
- Create: `app/api/books/route.ts`
- Create: `app/api/books/[slug]/route.ts`

- [ ] **Step 1: Create app/api/books/route.ts**

```typescript
import { NextRequest, NextResponse } from "next/server"
import { searchBooks } from "@/lib/data"
import type { BookSearchFilters } from "@/lib/types"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const q = searchParams.get("q") ?? ""
  const genre = searchParams.get("genre") ?? undefined
  const sort = searchParams.get("sort") as BookSearchFilters["sort"] ?? "title"
  const page = Number(searchParams.get("page") ?? "1")
  const limit = Number(searchParams.get("limit") ?? "12")

  const result = await searchBooks(q, { genre, sort, page, limit })
  return NextResponse.json(result)
}
```

- [ ] **Step 2: Create app/api/books/[slug]/route.ts**

```typescript
import { NextRequest, NextResponse } from "next/server"
import { getBookBySlug } from "@/lib/data"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const book = await getBookBySlug(slug)

  if (!book) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 })
  }

  return NextResponse.json(book)
}
```

- [ ] **Step 3: Commit**

```bash
git add app/api/ && git commit -m "feat: add book search and detail API routes"
```

---

### Task 11: Homepage

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Build the full homepage**

```tsx
import { HeroSection } from "@/components/hero-section"
import { BookOfTheMonth } from "@/components/book-of-the-month"
import { BookCard } from "@/components/book-card"
import { CategoryCard } from "@/components/category-card"
import { EventCard } from "@/components/event-card"
import { NewsletterForm } from "@/components/newsletter-form"
import { TestimonialCard } from "@/components/testimonial-card"
import {
  getBooks,
  getAuthors,
  getBookOfTheMonth,
  getBooksByCollection,
  getEvents,
  getGenres,
  getLocations,
} from "@/lib/data"

const testimonials = [
  {
    quote:
      "ACME Co. is everything a bookstore should be. The staff recommendations are always spot-on, and I've discovered so many hidden gems here.",
    author: "Sarah M.",
    role: "Regular Customer",
  },
  {
    quote:
      "The book club changed my reading life. I've met incredible people and read books I never would have picked up on my own.",
    author: "James T.",
    role: "Book Club Member",
  },
  {
    quote:
      "My kids beg to go to story hour every Saturday. The Parkside location is our second home. Thank you for creating such a magical space!",
    author: "Maria L.",
    role: "Parent & Reader",
  },
  {
    quote:
      "As someone who reads 50+ books a year, I'm picky about bookstores. ACME Co. is the real deal — curated with care and full of surprises.",
    author: "David K.",
    role: "Avid Reader",
  },
]

export default async function HomePage() {
  const [
    books,
    authors,
    bookOfMonth,
    staffPicks,
    newArrivals,
    events,
    genres,
    locations,
  ] = await Promise.all([
    getBooks(),
    getAuthors(),
    getBookOfTheMonth(),
    getBooksByCollection("staff-picks"),
    getBooksByCollection("new-arrivals"),
    getEvents(),
    getGenres(),
    getLocations(),
  ])

  const authorMap = new Map(authors.map((a) => [a.slug, a.name]))
  const locationMap = new Map(locations.map((l) => [l.slug, l.name]))

  const genreCounts = new Map<string, number>()
  for (const book of books) {
    for (const genre of book.genre) {
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1)
    }
  }

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Book of the Month */}
      {bookOfMonth && (
        <BookOfTheMonth
          book={bookOfMonth}
          authorName={authorMap.get(bookOfMonth.author) ?? bookOfMonth.author}
        />
      )}

      {/* Staff Picks */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold">Staff Picks</h2>
          <p className="mt-1 text-muted-foreground">
            Hand-selected favorites from the ACME Co. team
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {staffPicks.slice(0, 6).map((book) => (
              <BookCard
                key={book.slug}
                book={book}
                authorName={authorMap.get(book.author)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold">Browse by Category</h2>
          <p className="mt-1 text-muted-foreground">
            Find your next read by genre
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from(genreCounts.entries())
              .filter(([genre]) => !["classic", "romance"].includes(genre))
              .map(([genre, count]) => (
                <CategoryCard key={genre} genre={genre} count={count} />
              ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold">New Arrivals</h2>
          <p className="mt-1 text-muted-foreground">
            Fresh additions to our shelves
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {newArrivals.slice(0, 6).map((book) => (
              <BookCard
                key={book.slug}
                book={book}
                authorName={authorMap.get(book.author)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold">Upcoming Events</h2>
          <p className="mt-1 text-muted-foreground">
            Join us for readings, workshops, and more
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 3).map((event) => (
              <EventCard
                key={event.slug}
                event={event}
                locationName={locationMap.get(event.location)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterForm />

      {/* Testimonials */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-bold">
            What Our Readers Say
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <TestimonialCard key={t.author} {...t} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
```

- [ ] **Step 2: Verify homepage renders**

```bash
pnpm dev
```

Open localhost:3000. All sections should render (images will be broken — that's expected since we don't have actual cover/author images yet; the placeholder bg-muted backgrounds will show). Stop dev server.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx && git commit -m "feat: build full homepage with all sections"
```

---

### Task 12: Book Catalog Page with Search/Filter

**Files:**
- Create: `components/search-bar.tsx`
- Create: `components/filter-sidebar.tsx`
- Create: `app/books/page.tsx`

- [ ] **Step 1: Create components/search-bar.tsx**

```tsx
"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get("q") ?? "")

  const updateSearch = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set("q", value)
      } else {
        params.delete("q")
      }
      params.delete("page")
      router.push(`/books?${params.toString()}`)
    },
    [router, searchParams]
  )

  useEffect(() => {
    const timer = setTimeout(() => {
      updateSearch(query)
    }, 300)
    return () => clearTimeout(timer)
  }, [query, updateSearch])

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search books, authors, descriptions..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-10"
      />
    </div>
  )
}
```

- [ ] **Step 2: Create components/filter-sidebar.tsx**

```tsx
"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Badge } from "@/components/ui/badge"

interface FilterSidebarProps {
  genres: string[]
}

export function FilterSidebar({ genres }: FilterSidebarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeGenre = searchParams.get("genre") ?? ""
  const activeSort = searchParams.get("sort") ?? "title"

  function setFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.delete("page")
    router.push(`/books?${params.toString()}`)
  }

  function formatGenre(genre: string) {
    return genre
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
  }

  return (
    <aside className="space-y-6">
      {/* Genre filter */}
      <div>
        <h3 className="font-heading text-sm font-semibold">Genre</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge
            variant={activeGenre === "" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("genre", "")}
          >
            All
          </Badge>
          {genres.map((genre) => (
            <Badge
              key={genre}
              variant={activeGenre === genre ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setFilter("genre", genre)}
            >
              {formatGenre(genre)}
            </Badge>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="font-heading text-sm font-semibold">Sort by</h3>
        <div className="mt-3 flex gap-2">
          <Badge
            variant={activeSort === "title" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("sort", "title")}
          >
            Title
          </Badge>
          <Badge
            variant={activeSort === "date" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("sort", "date")}
          >
            Year Published
          </Badge>
        </div>
      </div>
    </aside>
  )
}
```

- [ ] **Step 3: Create app/books/page.tsx**

```tsx
import { Suspense } from "react"
import { PageHeader } from "@/components/page-header"
import { BookGrid, BookGridSkeleton } from "@/components/book-grid"
import { SearchBar } from "@/components/search-bar"
import { FilterSidebar } from "@/components/filter-sidebar"
import { Button } from "@/components/ui/button"
import { searchBooks, getAuthors, getGenres } from "@/lib/data"
import Link from "next/link"

interface BooksPageProps {
  searchParams: Promise<{
    q?: string
    genre?: string
    sort?: string
    page?: string
  }>
}

export const metadata = {
  title: "Book Catalog",
  description: "Browse our full collection of timeless classics and hidden gems.",
}

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const params = await searchParams
  const q = params.q ?? ""
  const genre = params.genre ?? undefined
  const sort = (params.sort as "title" | "date") ?? "title"
  const page = Number(params.page ?? "1")

  const [result, authors, genres] = await Promise.all([
    searchBooks(q, { genre, sort, page, limit: 12 }),
    getAuthors(),
    getGenres(),
  ])

  return (
    <>
      <PageHeader
        title="Book Catalog"
        subtitle={`${result.total} books in our collection`}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <div className="space-y-6">
            <Suspense>
              <SearchBar />
              <FilterSidebar genres={genres} />
            </Suspense>
          </div>
          <div>
            <Suspense fallback={<BookGridSkeleton />}>
              <BookGrid books={result.books} authors={authors} />
            </Suspense>

            {/* Pagination */}
            {result.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                {page > 1 && (
                  <Button variant="outline" asChild>
                    <Link
                      href={`/books?${new URLSearchParams({
                        ...(q ? { q } : {}),
                        ...(genre ? { genre } : {}),
                        sort,
                        page: String(page - 1),
                      }).toString()}`}
                    >
                      Previous
                    </Link>
                  </Button>
                )}
                <span className="text-sm text-muted-foreground">
                  Page {result.page} of {result.totalPages}
                </span>
                {page < result.totalPages && (
                  <Button variant="outline" asChild>
                    <Link
                      href={`/books?${new URLSearchParams({
                        ...(q ? { q } : {}),
                        ...(genre ? { genre } : {}),
                        sort,
                        page: String(page + 1),
                      }).toString()}`}
                    >
                      Next
                    </Link>
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add components/search-bar.tsx components/filter-sidebar.tsx app/books/page.tsx && git commit -m "feat: add book catalog page with search, filter, and pagination"
```

---

### Task 13: Book Detail Page

**Files:**
- Create: `app/books/[slug]/page.tsx`

- [ ] **Step 1: Create app/books/[slug]/page.tsx**

```tsx
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/page-header"
import { BookCard } from "@/components/book-card"
import { ArrowLeft, BookOpen, Calendar, Hash } from "lucide-react"
import {
  getBookBySlug,
  getBooks,
  getBooksByGenre,
  getAuthorBySlug,
  getAuthors,
} from "@/lib/data"

interface BookDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const books = await getBooks()
  return books.map((book) => ({ slug: book.slug }))
}

export async function generateMetadata({
  params,
}: BookDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const book = await getBookBySlug(slug)
  if (!book) return { title: "Book Not Found" }

  return {
    title: book.title,
    description: book.description.slice(0, 160),
  }
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { slug } = await params
  const book = await getBookBySlug(slug)
  if (!book) notFound()

  const [author, relatedBooks, authors] = await Promise.all([
    getAuthorBySlug(book.author),
    getBooksByGenre(book.genre[0]),
    getAuthors(),
  ])

  const authorMap = new Map(authors.map((a) => [a.slug, a.name]))
  const related = relatedBooks
    .filter((b) => b.slug !== book.slug)
    .slice(0, 4)

  return (
    <>
      <PageHeader
        title={book.title}
        breadcrumbs={[{ label: "Books", href: "/books" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[300px_1fr]">
          {/* Cover */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted shadow-xl">
            <Image
              src={book.coverImage}
              alt={`Cover of ${book.title}`}
              fill
              className="object-cover"
              sizes="300px"
              priority
            />
          </div>

          {/* Details */}
          <div>
            <div className="flex flex-wrap gap-2">
              {book.genre.map((g) => (
                <Badge key={g} variant="secondary">
                  <Link href={`/books/category/${g}`}>
                    {g.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                  </Link>
                </Badge>
              ))}
            </div>

            <h1 className="mt-4 font-heading text-3xl font-bold">{book.title}</h1>

            {author && (
              <p className="mt-2 text-lg text-muted-foreground">
                by{" "}
                <Link
                  href={`/authors/${author.slug}`}
                  className="underline hover:text-primary"
                >
                  {author.name}
                </Link>
              </p>
            )}

            <Separator className="my-6" />

            <p className="leading-relaxed text-foreground">{book.description}</p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Published {book.publishedYear > 0 ? book.publishedYear : `${Math.abs(book.publishedYear)} BC`}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                <span>{book.pageCount} pages</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Hash className="h-4 w-4" />
                <span>{book.isbn}</span>
              </div>
            </div>

            <div className="mt-8">
              <Button variant="outline" asChild>
                <Link href="/books">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Catalog
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-heading text-2xl font-bold">You might also like</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {related.map((b) => (
                <BookCard
                  key={b.slug}
                  book={b}
                  authorName={authorMap.get(b.author)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add app/books/\\[slug\\]/ && git commit -m "feat: add book detail page with related books"
```

---

### Task 14: Category, Collections, and Author Pages

**Files:**
- Create: `app/books/category/[slug]/page.tsx`
- Create: `app/collections/page.tsx`
- Create: `app/collections/[slug]/page.tsx`
- Create: `app/authors/[slug]/page.tsx`

- [ ] **Step 1: Create app/books/category/[slug]/page.tsx**

```tsx
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { BookGrid } from "@/components/book-grid"
import { getBooksByGenre, getBooks, getAuthors } from "@/lib/data"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

const genreDescriptions: Record<string, string> = {
  fiction: "Stories born from imagination — novels that transport you to other lives and worlds.",
  classic: "The works that have stood the test of time and shaped the literary canon.",
  romance: "Love stories that make your heart race and your soul sing.",
  "science-fiction": "Imaginative tales of science, technology, and the future of humanity.",
  fantasy: "Magical worlds, mythical creatures, and epic quests beyond the ordinary.",
  mystery: "Puzzles, clues, and detective work — stories that keep you guessing until the end.",
  horror: "Tales of terror, the supernatural, and things that go bump in the night.",
  adventure: "Bold journeys, daring exploits, and the thrill of the unknown.",
  poetry: "Words distilled to their essence — rhythm, imagery, and the music of language.",
  children: "Enchanting stories for young readers and the young at heart.",
  "non-fiction": "True stories, deep thinking, and explorations of the real world.",
  philosophy: "Big questions, timeless wisdom, and explorations of meaning and existence.",
}

export async function generateStaticParams() {
  const books = await getBooks()
  const genres = new Set<string>()
  for (const book of books) {
    for (const genre of book.genre) {
      genres.add(genre)
    }
  }
  return Array.from(genres).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const displayName = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
  return {
    title: `${displayName} Books`,
    description: genreDescriptions[slug] ?? `Browse our ${displayName} collection.`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const [books, authors] = await Promise.all([
    getBooksByGenre(slug),
    getAuthors(),
  ])

  if (books.length === 0) notFound()

  const displayName = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")

  return (
    <>
      <PageHeader
        title={displayName}
        subtitle={genreDescriptions[slug] ?? `${books.length} books in this category`}
        breadcrumbs={[{ label: "Books", href: "/books" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BookGrid books={books} authors={authors} />
      </div>
    </>
  )
}
```

- [ ] **Step 2: Create app/collections/page.tsx**

```tsx
import Link from "next/link"
import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { getCollections, getBooksByCollection } from "@/lib/data"
import {
  Heart, Sparkles, TrendingUp, Trophy, Gem, Sun,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  Heart,
  Sparkles,
  TrendingUp,
  Trophy,
  Gem,
  Sun,
}

export const metadata: Metadata = {
  title: "Collections",
  description: "Curated book collections hand-picked by the ACME Co. team.",
}

export default async function CollectionsPage() {
  const collections = await getCollections()

  const collectionsWithCounts = await Promise.all(
    collections.map(async (collection) => {
      const books = await getBooksByCollection(collection.slug)
      return { ...collection, bookCount: books.length }
    })
  )

  return (
    <>
      <PageHeader
        title="Collections"
        subtitle="Curated book lists hand-picked by the ACME Co. team"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collectionsWithCounts.map((collection) => {
            const Icon = iconMap[collection.icon] ?? Heart
            return (
              <Link key={collection.slug} href={`/collections/${collection.slug}`}>
                <Card className="group h-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-primary/50">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-semibold">
                      {collection.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {collection.description}
                    </p>
                    <p className="mt-3 text-sm font-medium text-primary">
                      {collection.bookCount} books &rarr;
                    </p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 3: Create app/collections/[slug]/page.tsx**

```tsx
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { BookGrid } from "@/components/book-grid"
import {
  getCollectionBySlug,
  getCollections,
  getBooksByCollection,
  getAuthors,
} from "@/lib/data"

interface CollectionDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const collections = await getCollections()
  return collections.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: CollectionDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const collection = await getCollectionBySlug(slug)
  if (!collection) return { title: "Collection Not Found" }
  return {
    title: collection.name,
    description: collection.description,
  }
}

export default async function CollectionDetailPage({
  params,
}: CollectionDetailPageProps) {
  const { slug } = await params
  const [collection, books, authors] = await Promise.all([
    getCollectionBySlug(slug),
    getBooksByCollection(slug),
    getAuthors(),
  ])

  if (!collection) notFound()

  return (
    <>
      <PageHeader
        title={collection.name}
        subtitle={collection.description}
        breadcrumbs={[{ label: "Collections", href: "/collections" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BookGrid books={books} authors={authors} />
      </div>
    </>
  )
}
```

- [ ] **Step 4: Create app/authors/[slug]/page.tsx**

```tsx
import { notFound } from "next/navigation"
import Image from "next/image"
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { BookGrid } from "@/components/book-grid"
import { Quote } from "lucide-react"
import {
  getAuthorBySlug,
  getAuthors,
  getBooks,
} from "@/lib/data"

interface AuthorPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const authors = await getAuthors()
  return authors.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) return { title: "Author Not Found" }
  return {
    title: author.name,
    description: author.bio.slice(0, 160),
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params
  const [author, allBooks, allAuthors] = await Promise.all([
    getAuthorBySlug(slug),
    getBooks(),
    getAuthors(),
  ])

  if (!author) notFound()

  const authorBooks = allBooks.filter((b) => b.author === slug)

  return (
    <>
      <PageHeader
        title={author.name}
        breadcrumbs={[{ label: "Books", href: "/books" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[200px_1fr]">
          {/* Author photo */}
          <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full bg-muted shadow-lg md:mx-0 md:w-full">
            <Image
              src={author.photo}
              alt={author.name}
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>

          {/* Bio */}
          <div>
            <p className="text-lg leading-relaxed">{author.bio}</p>
            <blockquote className="mt-6 flex items-start gap-3 rounded-lg bg-muted/50 p-4">
              <Quote className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <p className="italic text-muted-foreground">
                &ldquo;{author.quote}&rdquo;
              </p>
            </blockquote>
          </div>
        </div>

        {/* Author's books */}
        {authorBooks.length > 0 && (
          <section className="mt-16">
            <h2 className="font-heading text-2xl font-bold">
              Books by {author.name}
            </h2>
            <div className="mt-6">
              <BookGrid books={authorBooks} authors={allAuthors} />
            </div>
          </section>
        )}
      </div>
    </>
  )
}
```

- [ ] **Step 5: Commit**

```bash
git add app/books/category/ app/collections/ app/authors/ && git commit -m "feat: add category, collection, and author spotlight pages"
```

---

### Task 15: Blog Pages

**Files:**
- Create: `app/blog/page.tsx`
- Create: `app/blog/[slug]/page.tsx`

- [ ] **Step 1: Create app/blog/page.tsx**

```tsx
import Link from "next/link"
import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import { Calendar } from "lucide-react"
import { getBlogPosts } from "@/lib/data"

export const metadata: Metadata = {
  title: "Blog",
  description: "Stories, recommendations, and news from the ACME Co. team.",
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <>
      <PageHeader
        title="Blog"
        subtitle="Stories, recommendations, and news from the ACME Co. team"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="group h-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-semibold group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                    <span>&middot;</span>
                    <span>{post.author}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 2: Create app/blog/[slug]/page.tsx**

```tsx
import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { MDXRemote } from "next-mdx-remote/rsc"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { ArrowLeft, Calendar } from "lucide-react"
import { getBlogPostBySlug, getBlogPosts } from "@/lib/data"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)
  if (!post) return { title: "Post Not Found" }
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)
  if (!post) notFound()

  return (
    <>
      <PageHeader
        title={post.meta.title}
        breadcrumbs={[{ label: "Blog", href: "/blog" }]}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {new Date(post.meta.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span>&middot;</span>
          <span>{post.meta.author}</span>
          <span>&middot;</span>
          <div className="flex gap-1">
            {post.meta.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-heading prose-a:text-primary">
          <MDXRemote source={post.content} />
        </div>

        <div className="mt-12">
          <Button variant="outline" asChild>
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              All Posts
            </Link>
          </Button>
        </div>
      </article>
    </>
  )
}
```

- [ ] **Step 3: Install prose typography plugin**

```bash
pnpm add @tailwindcss/typography
```

Add the plugin to `globals.css` imports (Tailwind v4 style):

```css
@import "@tailwindcss/typography";
```

- [ ] **Step 4: Commit**

```bash
git add app/blog/ && git commit -m "feat: add blog listing and MDX post pages"
```

---

### Task 16: Events, Locations, FAQ, Contact, About Pages

**Files:**
- Create: `app/events/page.tsx`
- Create: `app/locations/page.tsx`
- Create: `app/faq/page.tsx`
- Create: `app/contact/page.tsx`
- Create: `app/about/page.tsx`

- [ ] **Step 1: Create app/events/page.tsx**

```tsx
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { EventCard } from "@/components/event-card"
import { getEvents, getLocations } from "@/lib/data"

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming readings, workshops, book clubs, and more at ACME Co.",
}

export default async function EventsPage() {
  const [events, locations] = await Promise.all([getEvents(), getLocations()])
  const locationMap = new Map(locations.map((l) => [l.slug, l.name]))

  return (
    <>
      <PageHeader
        title="Upcoming Events"
        subtitle="Join us for readings, workshops, book clubs, and more"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event) => (
            <EventCard
              key={event.slug}
              event={event}
              locationName={locationMap.get(event.location)}
            />
          ))}
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 2: Create app/locations/page.tsx**

```tsx
import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { MapPin, Clock, Phone } from "lucide-react"
import { getLocations } from "@/lib/data"

export const metadata: Metadata = {
  title: "Locations",
  description: "Find an ACME Co. Bookstore near you.",
}

export default async function LocationsPage() {
  const locations = await getLocations()

  return (
    <>
      <PageHeader
        title="Our Locations"
        subtitle="Three cozy spots to discover your next great read"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {locations.map((location) => (
            <Card key={location.slug} className="h-full">
              <CardContent className="p-6">
                <div className="mb-4 flex h-48 items-center justify-center rounded-lg bg-muted">
                  <MapPin className="h-12 w-12 text-muted-foreground/30" />
                </div>
                <h3 className="font-heading text-xl font-semibold">
                  {location.name}
                </h3>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {location.address}
                      <br />
                      {location.city}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0" />
                    {location.hours}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0" />
                    {location.phone}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 3: Create app/faq/page.tsx**

```tsx
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { getFAQ } from "@/lib/data"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about ACME Co. Bookstore.",
}

export default async function FAQPage() {
  const faq = await getFAQ()

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about ACME Co."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Accordion type="single" collapsible className="w-full">
          {faq.map((entry, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="font-heading text-left">
                {entry.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {entry.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  )
}
```

- [ ] **Step 4: Create app/contact/page.tsx**

```tsx
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ContactForm } from "./contact-form"
import { Mail, Phone, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the ACME Co. Bookstore team.",
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          <ContactForm />

          {/* Contact info */}
          <div className="space-y-6">
            <h3 className="font-heading text-xl font-semibold">Get in Touch</h3>
            <div className="space-y-4 text-muted-foreground">
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                hello@acmebooks.example.com
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                (555) 123-4567
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                742 Evergreen Terrace, Bookville, CA 90210
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
```

Then create `app/contact/contact-form.tsx`:

```tsx
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center p-8 text-center">
          <CheckCircle className="h-12 w-12 text-primary" />
          <h3 className="mt-4 font-heading text-xl font-semibold">
            Message Sent!
          </h3>
          <p className="mt-2 text-muted-foreground">
            Thanks for reaching out. We&apos;ll get back to you soon.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" required placeholder="Your name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" required placeholder="your@email.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <textarea
          id="message"
          required
          rows={5}
          placeholder="What's on your mind?"
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
      <Button type="submit" size="lg">
        Send Message
      </Button>
    </form>
  )
}
```

- [ ] **Step 5: Create app/about/page.tsx**

```tsx
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Heart, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "About",
  description: "The story behind ACME Co. Bookstore.",
}

const values = [
  {
    icon: BookOpen,
    title: "Curated, Not Cluttered",
    description:
      "Every book on our shelves has been read and championed by our team. We believe in quality over quantity.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We're more than a store — we're a gathering place for book lovers. Our events, clubs, and workshops bring readers together.",
  },
  {
    icon: Heart,
    title: "Passion-Driven",
    description:
      "Our staff doesn't just sell books — they live them. Every recommendation comes from genuine love for literature.",
  },
  {
    icon: Sparkles,
    title: "Always Discovering",
    description:
      "We're constantly on the lookout for hidden gems and fresh perspectives to add to our collection.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About ACME Co." subtitle="Our story, mission, and values" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Story */}
        <section className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold">Our Story</h2>
          <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              ACME Co. Bookstore was born from a simple idea: that every neighborhood
              deserves a bookstore that feels like home. A place where the shelves are
              curated with care, the staff knows your reading taste, and every visit
              ends with a book you didn&apos;t know you needed.
            </p>
            <p>
              What started as a single storefront in downtown Bookville has grown into
              three beloved locations, each with its own personality but sharing the
              same commitment to connecting readers with extraordinary stories.
            </p>
            <p>
              We specialize in timeless literature — the kind of books that have shaped
              cultures, sparked movements, and changed the way people think. From the
              classics that everyone should read to the hidden gems that deserve a
              wider audience, our collection is a carefully curated journey through
              the best of human storytelling.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="mt-16">
          <h2 className="text-center font-heading text-2xl font-bold">
            What We Believe
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="h-full">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-heading font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team placeholder */}
        <section className="mt-16 text-center">
          <h2 className="font-heading text-2xl font-bold">Meet the Team</h2>
          <p className="mt-2 text-muted-foreground">
            A small, passionate crew of book lovers who live and breathe literature.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {["Alex", "Jordan", "Sam", "Casey"].map((name) => (
              <div key={name} className="text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-muted text-2xl font-heading font-bold text-muted-foreground">
                  {name[0]}
                </div>
                <p className="mt-3 font-heading font-semibold">{name}</p>
                <p className="text-sm text-muted-foreground">Bookseller</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
```

- [ ] **Step 6: Commit**

```bash
git add app/events/ app/locations/ app/faq/ app/contact/ app/about/ && git commit -m "feat: add Events, Locations, FAQ, Contact, and About pages"
```

---

## Phase 5: Polish & Documentation

### Task 17: Placeholder Images

**Files:**
- Create: placeholder SVG generation script or manual placeholders

- [ ] **Step 1: Create a simple placeholder cover generation approach**

Since we don't have actual cover images, create a Next.js image fallback. Update `components/book-card.tsx` and `components/author-card.tsx` to gracefully handle missing images by showing a colored placeholder with the book/author initial.

In `book-card.tsx`, replace the `Image` component with a wrapper that handles errors:

Create `components/cover-placeholder.tsx`:

```tsx
import { BookOpen } from "lucide-react"

interface CoverPlaceholderProps {
  title: string
  className?: string
}

const colors = [
  "from-orange-400 to-rose-400",
  "from-violet-400 to-purple-500",
  "from-cyan-400 to-blue-400",
  "from-emerald-400 to-teal-500",
  "from-amber-400 to-orange-400",
  "from-pink-400 to-rose-500",
  "from-indigo-400 to-violet-500",
  "from-lime-400 to-emerald-500",
]

function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash)
}

export function CoverPlaceholder({ title, className }: CoverPlaceholderProps) {
  const colorIndex = hashString(title) % colors.length
  const gradient = colors[colorIndex]

  return (
    <div
      className={`flex flex-col items-center justify-center bg-gradient-to-br ${gradient} p-4 text-white ${className ?? ""}`}
    >
      <BookOpen className="mb-2 h-8 w-8 opacity-80" />
      <p className="text-center font-heading text-sm font-semibold leading-tight opacity-90">
        {title}
      </p>
    </div>
  )
}
```

Then update `book-card.tsx` to use `CoverPlaceholder` instead of `Image` (since we don't have actual cover files):

Replace the Image block with:
```tsx
<div className="relative aspect-[2/3] w-full overflow-hidden bg-muted">
  <CoverPlaceholder title={book.title} className="h-full w-full" />
</div>
```

Similarly update all pages that use `Image` for book covers and author photos to use placeholder components. The `CoverPlaceholder` provides a colorful, unique gradient for each book based on its title hash.

- [ ] **Step 2: Create author placeholder component**

Create `components/author-placeholder.tsx`:

```tsx
interface AuthorPlaceholderProps {
  name: string
  className?: string
}

export function AuthorPlaceholder({ name, className }: AuthorPlaceholderProps) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      className={`flex items-center justify-center bg-muted text-muted-foreground font-heading font-bold text-xl ${className ?? ""}`}
    >
      {initials}
    </div>
  )
}
```

Update `author-card.tsx` and `app/authors/[slug]/page.tsx` to use `AuthorPlaceholder` instead of `Image`.

- [ ] **Step 3: Commit**

```bash
git add components/cover-placeholder.tsx components/author-placeholder.tsx components/book-card.tsx components/author-card.tsx app/books/\\[slug\\]/page.tsx app/authors/\\[slug\\]/page.tsx app/page.tsx components/book-of-the-month.tsx && git commit -m "feat: add colorful placeholder images for books and authors"
```

---

### Task 18: next.config.ts and Build Verification

**Files:**
- Modify: `next.config.ts`

- [ ] **Step 1: Update next.config.ts**

```typescript
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactCompiler: true,
}

export default nextConfig
```

- [ ] **Step 2: Run a full build to verify everything compiles**

```bash
pnpm build
```

Expected: Build succeeds with no errors. Fix any type errors, import issues, or rendering problems that come up.

- [ ] **Step 3: Run dev server and verify all pages**

```bash
pnpm dev
```

Check each page manually:
- `/` — Homepage with all sections
- `/books` — Catalog with search/filter
- `/books/pride-and-prejudice` — Book detail
- `/books/category/fiction` — Category page
- `/collections` — All collections
- `/collections/staff-picks` — Single collection
- `/authors/jane-austen` — Author spotlight
- `/blog` — Blog listing
- `/blog/welcome-to-acme` — Blog post
- `/events` — Events
- `/locations` — Locations
- `/faq` — FAQ
- `/contact` — Contact form
- `/about` — About page

Stop dev server.

- [ ] **Step 4: Commit any build fixes**

```bash
git add -A && git commit -m "fix: resolve build issues and verify all pages render"
```

---

### Task 19: Documentation (CLAUDE.md, AGENTS.md, README, LICENSE)

**Files:**
- Create: `CLAUDE.md`
- Create: `AGENTS.md`
- Modify: `README.md`
- Create: `LICENSE`

- [ ] **Step 1: Create CLAUDE.md**

```markdown
# CLAUDE.md

Project-level guidance for AI agents working in this codebase.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React Server Components)
- **UI:** shadcn/ui (installed via CLI: `pnpm dlx shadcn@latest add <component>`)
- **Styling:** Tailwind CSS v4
- **Package Manager:** pnpm (always use `pnpm`, never `npm` or `yarn`)
- **Language:** TypeScript (strict mode)
- **Deployment:** Vercel

## Critical Rules

### No `as any`

Never use `as any` type assertions. Instead:
- Use `unknown` + type guards for unknown data
- Use proper generics
- Use discriminated unions
- If you think you need `as any`, you're modeling the type wrong

### Data Access

- Always use functions from `lib/data.ts` to access data
- Never import JSON files directly in components or pages
- All data functions are async and return properly typed results

### Components

- **shadcn components** live in `components/ui/` — add via CLI, don't hand-write
- **Custom components** live in `components/` — compose shadcn primitives
- File naming: kebab-case (e.g., `book-card.tsx`)
- Export naming: PascalCase (e.g., `BookCard`)

### Styling

- Tailwind classes only — no CSS modules, no inline styles
- Follow the Sunset Palette theme (CSS variables in `globals.css`)
- Use `font-heading` for headings (Lora serif font)
- Border radius: `rounded-lg` to `rounded-xl` for the playful feel

### Next.js 16 Specifics

- Use `proxy.ts` not `middleware.ts` for request-level logic
- Use `"use cache"` directive for static/cached components
- React Compiler is enabled — no manual `useMemo`/`useCallback`
- `params` and `searchParams` are `Promise` types — always `await` them

## Commands

```bash
pnpm dev       # Start dev server
pnpm build     # Production build
pnpm lint      # Run ESLint
pnpm start     # Start production server
```

## Project Structure

- `app/` — Next.js pages and API routes
- `components/` — React components (ui/ for shadcn, root for custom)
- `data/` — JSON seed data and MDX blog posts
- `lib/` — Types, data access functions, utilities
- `public/` — Static assets
```

- [ ] **Step 2: Create AGENTS.md**

```markdown
# AGENTS.md

Walkthrough guidance for AI coding agents working in this repository.

## Repository Map

| Directory | Purpose |
|-----------|---------|
| `app/` | Next.js App Router pages and API routes |
| `app/api/` | REST API routes for book search/filter |
| `components/ui/` | shadcn/ui components (CLI-managed, don't edit directly) |
| `components/` | Custom components that compose shadcn primitives |
| `data/` | JSON seed data files and MDX blog posts |
| `data/blog/` | MDX blog post files with frontmatter |
| `lib/types.ts` | All TypeScript interfaces |
| `lib/data.ts` | Data access functions (the only way to read data) |
| `lib/utils.ts` | Utility helpers (cn, etc.) |
| `public/` | Static assets (images, favicon) |

## Common Tasks

### Adding a New Book

1. Add the book object to `data/books.json` following the `Book` interface in `lib/types.ts`
2. If the author doesn't exist, add them to `data/authors.json`
3. Assign the book to collections via the `collections` array
4. The book automatically appears in catalog, category pages, and collection pages

### Adding a New Page

1. Create `app/<page-name>/page.tsx`
2. Use `PageHeader` component for the page title section
3. Import data via `lib/data.ts` functions
4. Add a link in `components/site-nav.tsx` and/or `components/footer.tsx`
5. Export `metadata` for SEO

### Adding a New shadcn Component

```bash
pnpm dlx shadcn@latest add <component-name>
```

This installs to `components/ui/`. Never hand-write shadcn components.

### Adding a New Custom Component

1. Create `components/<component-name>.tsx` (kebab-case filename)
2. Export PascalCase component name
3. Compose shadcn primitives from `components/ui/`
4. Use Tailwind classes for styling
5. Use `font-heading` class for heading text

### Adding a New Blog Post

1. Create `data/blog/<slug>.mdx`
2. Add frontmatter: title, date, excerpt, author, tags
3. Write content in MDX (standard Markdown + JSX)
4. Post automatically appears on `/blog` and `/blog/<slug>`

### Data Layer Pattern

The standard flow for adding a new data type:

```
lib/types.ts (interface) → data/<name>.json (seed data) → lib/data.ts (access functions) → app/api/ (optional API route) → app/<page>/page.tsx
```

## Anti-Patterns

- **`as any`** — Never use. See CLAUDE.md for alternatives.
- **Inline styles** — Use Tailwind classes instead.
- **Direct JSON imports** — Always go through `lib/data.ts`.
- **Skipping types** — Every function parameter and return value should be typed.
- **Hand-writing shadcn components** — Use the CLI to add them.
- **CSS modules** — Tailwind only.
- **`useMemo` / `useCallback`** — React Compiler handles this automatically.
- **`middleware.ts`** — Use `proxy.ts` in Next.js 16.

## Commit Conventions

- `feat:` — New feature or page
- `fix:` — Bug fix
- `refactor:` — Code restructuring without behavior change
- `docs:` — Documentation changes
- `style:` — Formatting, styling (no logic changes)
- `chore:` — Tooling, config, dependencies
```

- [ ] **Step 3: Create LICENSE**

```
MIT License

Copyright (c) 2026 Sitemarks AI, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

- [ ] **Step 4: Replace README.md**

```markdown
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
```

- [ ] **Step 5: Commit documentation**

```bash
git add CLAUDE.md AGENTS.md LICENSE README.md && git commit -m "docs: add CLAUDE.md, AGENTS.md, README, and MIT license"
```

---

### Task 20: Final Build Verification

- [ ] **Step 1: Run full production build**

```bash
pnpm build
```

Expected: Build succeeds with zero errors and zero warnings. All pages should be statically generated.

- [ ] **Step 2: Test production build locally**

```bash
pnpm start
```

Visit all major pages at localhost:3000 to verify production rendering. Stop server.

- [ ] **Step 3: Run linter**

```bash
pnpm lint
```

Fix any lint issues.

- [ ] **Step 4: Commit any final fixes**

```bash
git add -A && git commit -m "chore: final build verification and lint fixes"
```
