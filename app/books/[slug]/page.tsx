import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/page-header"
import { BookCard } from "@/components/book-card"
import { CoverPlaceholder } from "@/components/cover-placeholder"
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
            <CoverPlaceholder
              title={book.title}
              className="absolute inset-0 h-full w-full"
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
