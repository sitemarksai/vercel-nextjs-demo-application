import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Heart, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "About",
  description: "The story behind ACME Co. Bookstore.",
}

const values = [
  {
    icon: BookOpen,
    title: "Curated, Not Cluttered",
    description:
      "Every book on our shelves has been read and championed by our team. We believe in quality over quantity.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We're more than a store — we're a gathering place for book lovers. Our events, clubs, and workshops bring readers together.",
  },
  {
    icon: Heart,
    title: "Passion-Driven",
    description:
      "Our staff doesn't just sell books — they live them. Every recommendation comes from genuine love for literature.",
  },
  {
    icon: Sparkles,
    title: "Always Discovering",
    description:
      "We're constantly on the lookout for hidden gems and fresh perspectives to add to our collection.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About ACME Co." subtitle="Our story, mission, and values" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Story */}
        <section className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold">Our Story</h2>
          <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              ACME Co. Bookstore was born from a simple idea: that every neighborhood
              deserves a bookstore that feels like home. A place where the shelves are
              curated with care, the staff knows your reading taste, and every visit
              ends with a book you didn&apos;t know you needed.
            </p>
            <p>
              What started as a single storefront in downtown Bookville has grown into
              three beloved locations, each with its own personality but sharing the
              same commitment to connecting readers with extraordinary stories.
            </p>
            <p>
              We specialize in timeless literature — the kind of books that have shaped
              cultures, sparked movements, and changed the way people think. From the
              classics that everyone should read to the hidden gems that deserve a
              wider audience, our collection is a carefully curated journey through
              the best of human storytelling.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="mt-16">
          <h2 className="text-center font-heading text-2xl font-bold">
            What We Believe
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="h-full">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-heading font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team placeholder */}
        <section className="mt-16 text-center">
          <h2 className="font-heading text-2xl font-bold">Meet the Team</h2>
          <p className="mt-2 text-muted-foreground">
            A small, passionate crew of book lovers who live and breathe literature.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {["Alex", "Jordan", "Sam", "Casey"].map((name) => (
              <div key={name} className="text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-muted text-2xl font-heading font-bold text-muted-foreground">
                  {name[0]}
                </div>
                <p className="mt-3 font-heading font-semibold">{name}</p>
                <p className="text-sm text-muted-foreground">Bookseller</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
