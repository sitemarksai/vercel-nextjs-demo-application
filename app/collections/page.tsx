import Link from "next/link"
import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { getCollections, getBooksByCollection } from "@/lib/data"
import {
  Heart, Sparkles, TrendingUp, Trophy, Gem, Sun,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  Heart,
  Sparkles,
  TrendingUp,
  Trophy,
  Gem,
  Sun,
}

export const metadata: Metadata = {
  title: "Collections",
  description: "Curated book collections hand-picked by the ACME Co. team.",
}

export default async function CollectionsPage() {
  const collections = await getCollections()

  const collectionsWithCounts = await Promise.all(
    collections.map(async (collection) => {
      const books = await getBooksByCollection(collection.slug)
      return { ...collection, bookCount: books.length }
    })
  )

  return (
    <>
      <PageHeader
        title="Collections"
        subtitle="Curated book lists hand-picked by the ACME Co. team"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collectionsWithCounts.map((collection) => {
            const Icon = iconMap[collection.icon] ?? Heart
            return (
              <Link key={collection.slug} href={`/collections/${collection.slug}`}>
                <Card className="group h-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-primary/50">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-semibold">
                      {collection.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {collection.description}
                    </p>
                    <p className="mt-3 text-sm font-medium text-primary">
                      {collection.bookCount} books &rarr;
                    </p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
