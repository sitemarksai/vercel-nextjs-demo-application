import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ContactForm } from "./contact-form"
import { Mail, Phone, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the ACME Co. Bookstore team.",
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          <ContactForm />

          {/* Contact info */}
          <div className="space-y-6">
            <h3 className="font-heading text-xl font-semibold">Get in Touch</h3>
            <div className="space-y-4 text-muted-foreground">
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                hello@acmebooks.example.com
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                (555) 123-4567
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                742 Evergreen Terrace, Bookville, CA 90210
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
