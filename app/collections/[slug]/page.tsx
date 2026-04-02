import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { BookGrid } from "@/components/book-grid"
import {
  getCollectionBySlug,
  getCollections,
  getBooksByCollection,
  getAuthors,
} from "@/lib/data"

interface CollectionDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const collections = await getCollections()
  return collections.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: CollectionDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const collection = await getCollectionBySlug(slug)
  if (!collection) return { title: "Collection Not Found" }
  return {
    title: collection.name,
    description: collection.description,
  }
}

export default async function CollectionDetailPage({
  params,
}: CollectionDetailPageProps) {
  const { slug } = await params
  const [collection, books, authors] = await Promise.all([
    getCollectionBySlug(slug),
    getBooksByCollection(slug),
    getAuthors(),
  ])

  if (!collection) notFound()

  return (
    <>
      <PageHeader
        title={collection.name}
        subtitle={collection.description}
        breadcrumbs={[{ label: "Collections", href: "/collections" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BookGrid books={books} authors={authors} />
      </div>
    </>
  )
}
