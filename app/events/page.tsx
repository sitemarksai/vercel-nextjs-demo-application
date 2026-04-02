import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { EventCard } from "@/components/event-card"
import { getEvents, getLocations } from "@/lib/data"

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming readings, workshops, book clubs, and more at ACME Co.",
}

export default async function EventsPage() {
  const [events, locations] = await Promise.all([getEvents(), getLocations()])
  const locationMap = new Map(locations.map((l) => [l.slug, l.name]))

  return (
    <>
      <PageHeader
        title="Upcoming Events"
        subtitle="Join us for readings, workshops, book clubs, and more"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event) => (
            <EventCard
              key={event.slug}
              event={event}
              locationName={locationMap.get(event.location)}
            />
          ))}
        </div>
      </div>
    </>
  )
}
