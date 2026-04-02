import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CoverPlaceholder } from "@/components/cover-placeholder"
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
          <CoverPlaceholder title={book.title} className="h-full w-full" />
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
