import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"
import type { StoreEvent } from "@/lib/types"

interface EventCardProps {
  event: StoreEvent
  locationName?: string
}

const eventTypeColors: Record<string, string> = {
  reading: "bg-primary/10 text-primary",
  signing: "bg-secondary/10 text-secondary",
  bookclub: "bg-accent/10 text-accent",
  workshop: "bg-destructive/10 text-destructive",
}

export function EventCard({ event, locationName }: EventCardProps) {
  const date = new Date(event.date)
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })
  const formattedTime = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <Card className="transition-all duration-300 hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <Badge
              variant="outline"
              className={eventTypeColors[event.type] ?? ""}
            >
              {event.type}
            </Badge>
            <h3 className="mt-2 font-heading text-lg font-semibold">
              {event.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {event.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formattedDate} at {formattedTime}
              </span>
              {locationName && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {locationName}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
