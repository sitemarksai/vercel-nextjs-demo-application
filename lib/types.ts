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
