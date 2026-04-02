import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { MapPin, Clock, Phone } from "lucide-react"
import { getLocations } from "@/lib/data"

export const metadata: Metadata = {
  title: "Locations",
  description: "Find an ACME Co. Bookstore near you.",
}

export default async function LocationsPage() {
  const locations = await getLocations()

  return (
    <>
      <PageHeader
        title="Our Locations"
        subtitle="Three cozy spots to discover your next great read"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {locations.map((location) => (
            <Card key={location.slug} className="h-full">
              <CardContent className="p-6">
                <div className="mb-4 flex h-48 items-center justify-center rounded-lg bg-muted">
                  <MapPin className="h-12 w-12 text-muted-foreground/30" />
                </div>
                <h3 className="font-heading text-xl font-semibold">
                  {location.name}
                </h3>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {location.address}
                      <br />
                      {location.city}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0" />
                    {location.hours}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0" />
                    {location.phone}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
