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
