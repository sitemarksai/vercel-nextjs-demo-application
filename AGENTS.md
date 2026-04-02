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
