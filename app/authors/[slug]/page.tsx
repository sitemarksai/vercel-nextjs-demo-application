import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { BookGrid } from "@/components/book-grid"
import { AuthorPlaceholder } from "@/components/author-placeholder"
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
            <AuthorPlaceholder
              name={author.name}
              className="absolute inset-0 h-full w-full rounded-full"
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
