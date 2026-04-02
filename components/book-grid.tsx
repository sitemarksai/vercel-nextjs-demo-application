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
