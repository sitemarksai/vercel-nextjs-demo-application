import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { BookGrid } from "@/components/book-grid"
import { getBooksByGenre, getBooks, getAuthors } from "@/lib/data"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

const genreDescriptions: Record<string, string> = {
  fiction: "Stories born from imagination — novels that transport you to other lives and worlds.",
  classic: "The works that have stood the test of time and shaped the literary canon.",
  romance: "Love stories that make your heart race and your soul sing.",
  "science-fiction": "Imaginative tales of science, technology, and the future of humanity.",
  fantasy: "Magical worlds, mythical creatures, and epic quests beyond the ordinary.",
  mystery: "Puzzles, clues, and detective work — stories that keep you guessing until the end.",
  horror: "Tales of terror, the supernatural, and things that go bump in the night.",
  adventure: "Bold journeys, daring exploits, and the thrill of the unknown.",
  poetry: "Words distilled to their essence — rhythm, imagery, and the music of language.",
  children: "Enchanting stories for young readers and the young at heart.",
  "non-fiction": "True stories, deep thinking, and explorations of the real world.",
  philosophy: "Big questions, timeless wisdom, and explorations of meaning and existence.",
}

export async function generateStaticParams() {
  const books = await getBooks()
  const genres = new Set<string>()
  for (const book of books) {
    for (const genre of book.genre) {
      genres.add(genre)
    }
  }
  return Array.from(genres).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const displayName = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
  return {
    title: `${displayName} Books`,
    description: genreDescriptions[slug] ?? `Browse our ${displayName} collection.`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const [books, authors] = await Promise.all([
    getBooksByGenre(slug),
    getAuthors(),
  ])

  if (books.length === 0) notFound()

  const displayName = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")

  return (
    <>
      <PageHeader
        title={displayName}
        subtitle={genreDescriptions[slug] ?? `${books.length} books in this category`}
        breadcrumbs={[{ label: "Books", href: "/books" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BookGrid books={books} authors={authors} />
      </div>
    </>
  )
}
