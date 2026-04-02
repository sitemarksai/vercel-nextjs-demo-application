import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
}

export function TestimonialCard({ quote, author, role }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <Quote className="h-8 w-8 text-primary/30" />
        <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <div className="mt-4">
          <p className="font-heading text-sm font-semibold">{author}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </CardContent>
    </Card>
  )
}
