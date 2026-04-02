import { HeroSection } from "@/components/hero-section"
import { BookOfTheMonth } from "@/components/book-of-the-month"
import { BookCard } from "@/components/book-card"
import { CategoryCard } from "@/components/category-card"
import { EventCard } from "@/components/event-card"
import { NewsletterForm } from "@/components/newsletter-form"
import { TestimonialCard } from "@/components/testimonial-card"
import {
  getBooks,
  getAuthors,
  getBookOfTheMonth,
  getBooksByCollection,
  getEvents,
  getGenres,
  getLocations,
} from "@/lib/data"

const testimonials = [
  {
    quote:
      "ACME Co. is everything a bookstore should be. The staff recommendations are always spot-on, and I've discovered so many hidden gems here.",
    author: "Sarah M.",
    role: "Regular Customer",
  },
  {
    quote:
      "The book club changed my reading life. I've met incredible people and read books I never would have picked up on my own.",
    author: "James T.",
    role: "Book Club Member",
  },
  {
    quote:
      "My kids beg to go to story hour every Saturday. The Parkside location is our second home. Thank you for creating such a magical space!",
    author: "Maria L.",
    role: "Parent & Reader",
  },
  {
    quote:
      "As someone who reads 50+ books a year, I'm picky about bookstores. ACME Co. is the real deal — curated with care and full of surprises.",
    author: "David K.",
    role: "Avid Reader",
  },
]

export default async function HomePage() {
  const [
    books,
    authors,
    bookOfMonth,
    staffPicks,
    newArrivals,
    events,
    genres,
    locations,
  ] = await Promise.all([
    getBooks(),
    getAuthors(),
    getBookOfTheMonth(),
    getBooksByCollection("staff-picks"),
    getBooksByCollection("new-arrivals"),
    getEvents(),
    getGenres(),
    getLocations(),
  ])

  const authorMap = new Map(authors.map((a) => [a.slug, a.name]))
  const locationMap = new Map(locations.map((l) => [l.slug, l.name]))

  const genreCounts = new Map<string, number>()
  for (const book of books) {
    for (const genre of book.genre) {
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1)
    }
  }

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Book of the Month */}
      {bookOfMonth && (
        <BookOfTheMonth
          book={bookOfMonth}
          authorName={authorMap.get(bookOfMonth.author) ?? bookOfMonth.author}
        />
      )}

      {/* Staff Picks */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold">Staff Picks</h2>
          <p className="mt-1 text-muted-foreground">
            Hand-selected favorites from the ACME Co. team
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {staffPicks.slice(0, 6).map((book) => (
              <BookCard
                key={book.slug}
                book={book}
                authorName={authorMap.get(book.author)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold">Browse by Category</h2>
          <p className="mt-1 text-muted-foreground">
            Find your next read by genre
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from(genreCounts.entries())
              .filter(([genre]) => !["classic", "romance"].includes(genre))
              .map(([genre, count]) => (
                <CategoryCard key={genre} genre={genre} count={count} />
              ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold">New Arrivals</h2>
          <p className="mt-1 text-muted-foreground">
            Fresh additions to our shelves
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {newArrivals.slice(0, 6).map((book) => (
              <BookCard
                key={book.slug}
                book={book}
                authorName={authorMap.get(book.author)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold">Upcoming Events</h2>
          <p className="mt-1 text-muted-foreground">
            Join us for readings, workshops, and more
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 3).map((event) => (
              <EventCard
                key={event.slug}
                event={event}
                locationName={locationMap.get(event.location)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterForm />

      {/* Testimonials */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-bold">
            What Our Readers Say
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <TestimonialCard key={t.author} {...t} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
