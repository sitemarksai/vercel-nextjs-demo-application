import Link from "next/link"
import { AuthorPlaceholder } from "@/components/author-placeholder"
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
        <AuthorPlaceholder name={author.name} className="h-full w-full" />
      </div>
      <h3 className="mt-3 font-heading text-sm font-semibold">{author.name}</h3>
      <p className="text-xs text-muted-foreground">
        {bookCount} {bookCount === 1 ? "book" : "books"}
      </p>
    </Link>
  )
}
