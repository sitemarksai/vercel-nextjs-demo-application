import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import {
  BookOpen, Wand2, Search, Skull, Compass, Feather, Baby, Brain,
} from "lucide-react"

const genreIcons: Record<string, React.ElementType> = {
  fiction: BookOpen,
  classic: BookOpen,
  romance: BookOpen,
  "science-fiction": Wand2,
  fantasy: Wand2,
  mystery: Search,
  horror: Skull,
  adventure: Compass,
  poetry: Feather,
  children: Baby,
  "non-fiction": Brain,
  philosophy: Brain,
}

interface CategoryCardProps {
  genre: string
  count: number
}

export function CategoryCard({ genre, count }: CategoryCardProps) {
  const Icon = genreIcons[genre] ?? BookOpen
  const displayName = genre
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")

  return (
    <Link href={`/books/category/${genre}`}>
      <Card className="group transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:border-primary/50">
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-heading font-semibold">{displayName}</h3>
            <p className="text-sm text-muted-foreground">
              {count} {count === 1 ? "book" : "books"}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
