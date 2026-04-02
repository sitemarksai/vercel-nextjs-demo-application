import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl">
            Your neighborhood bookstore,{" "}
            <span className="text-primary">reimagined</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Curated collections of timeless classics and hidden gems across three
            cozy locations. Discover your next favorite book with ACME Co.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/books">
                Browse Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/collections">Curated Lists</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
