"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mail, CheckCircle } from "lucide-react"

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="bg-primary/5 py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <Mail className="mx-auto h-10 w-10 text-primary" />
        <h2 className="mt-4 font-heading text-2xl font-bold">Get bookish with us</h2>
        <p className="mt-2 text-muted-foreground">
          Weekly recommendations, event updates, and behind-the-scenes stories
          delivered to your inbox.
        </p>
        {submitted ? (
          <div className="mt-6 flex items-center justify-center gap-2 text-primary">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">You&apos;re in! Check your inbox soon.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-md gap-2"
          >
            <Input
              type="email"
              placeholder="your@email.com"
              required
              className="flex-1"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        )}
      </div>
    </section>
  )
}
