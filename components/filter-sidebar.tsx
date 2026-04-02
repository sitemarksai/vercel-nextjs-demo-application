"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Badge } from "@/components/ui/badge"

interface FilterSidebarProps {
  genres: string[]
}

export function FilterSidebar({ genres }: FilterSidebarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeGenre = searchParams.get("genre") ?? ""
  const activeSort = searchParams.get("sort") ?? "title"

  function setFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.delete("page")
    router.push(`/books?${params.toString()}`)
  }

  function formatGenre(genre: string) {
    return genre
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
  }

  return (
    <aside className="space-y-6">
      {/* Genre filter */}
      <div>
        <h3 className="font-heading text-sm font-semibold">Genre</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge
            variant={activeGenre === "" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("genre", "")}
          >
            All
          </Badge>
          {genres.map((genre) => (
            <Badge
              key={genre}
              variant={activeGenre === genre ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setFilter("genre", genre)}
            >
              {formatGenre(genre)}
            </Badge>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="font-heading text-sm font-semibold">Sort by</h3>
        <div className="mt-3 flex gap-2">
          <Badge
            variant={activeSort === "title" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("sort", "title")}
          >
            Title
          </Badge>
          <Badge
            variant={activeSort === "date" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("sort", "date")}
          >
            Year Published
          </Badge>
        </div>
      </div>
    </aside>
  )
}
