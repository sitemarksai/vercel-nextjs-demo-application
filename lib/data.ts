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
