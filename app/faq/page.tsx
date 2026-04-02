import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { getFAQ } from "@/lib/data"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about ACME Co. Bookstore.",
}

export default async function FAQPage() {
  const faq = await getFAQ()

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about ACME Co."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Accordion type="single" collapsible className="w-full">
          {faq.map((entry, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="font-heading text-left">
                {entry.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {entry.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  )
}
