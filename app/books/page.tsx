import { Suspense } from "react"
import { PageHeader } from "@/components/page-header"
import { BookGrid, BookGridSkeleton } from "@/components/book-grid"
import { SearchBar } from "@/components/search-bar"
import { FilterSidebar } from "@/components/filter-sidebar"
import { Button } from "@/components/ui/button"
import { searchBooks, getAuthors, getGenres } from "@/lib/data"
import Link from "next/link"

interface BooksPageProps {
  searchParams: Promise<{
    q?: string
    genre?: string
    sort?: string
    page?: string
  }>
}

export const metadata = {
  title: "Book Catalog",
  description: "Browse our full collection of timeless classics and hidden gems.",
}

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const params = await searchParams
  const q = params.q ?? ""
  const genre = params.genre ?? undefined
  const sort = (params.sort as "title" | "date") ?? "title"
  const page = Number(params.page ?? "1")

  const [result, authors, genres] = await Promise.all([
    searchBooks(q, { genre, sort, page, limit: 12 }),
    getAuthors(),
    getGenres(),
  ])

  return (
    <>
      <PageHeader
        title="Book Catalog"
        subtitle={`${result.total} books in our collection`}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <div className="space-y-6">
            <Suspense>
              <SearchBar />
              <FilterSidebar genres={genres} />
            </Suspense>
          </div>
          <div>
            <Suspense fallback={<BookGridSkeleton />}>
              <BookGrid books={result.books} authors={authors} />
            </Suspense>

            {/* Pagination */}
            {result.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                {page > 1 && (
                  <Button variant="outline" nativeButton={false} render={
                    <Link
                      href={`/books?${new URLSearchParams({
                        ...(q ? { q } : {}),
                        ...(genre ? { genre } : {}),
                        sort,
                        page: String(page - 1),
                      }).toString()}`}
                    />
                  }>
                      Previous
                  </Button>
                )}
                <span className="text-sm text-muted-foreground">
                  Page {result.page} of {result.totalPages}
                </span>
                {page < result.totalPages && (
                  <Button variant="outline" nativeButton={false} render={
                    <Link
                      href={`/books?${new URLSearchParams({
                        ...(q ? { q } : {}),
                        ...(genre ? { genre } : {}),
                        sort,
                        page: String(page + 1),
                      }).toString()}`}
                    />
                  }>
                      Next
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
