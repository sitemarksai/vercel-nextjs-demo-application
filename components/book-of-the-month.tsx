import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import { CoverPlaceholder } from "@/components/cover-placeholder"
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
              <CoverPlaceholder title={book.title} className="h-full w-full" />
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
