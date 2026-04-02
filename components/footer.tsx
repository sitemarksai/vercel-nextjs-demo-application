import Link from "next/link"
import { BookOpen } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const footerLinks = {
  browse: [
    { href: "/books", label: "All Books" },
    { href: "/collections", label: "Collections" },
    { href: "/blog", label: "Blog" },
    { href: "/events", label: "Events" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/locations", label: "Locations" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="font-heading text-xl font-bold">ACME Co. Bookstore</span>
            </Link>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Your neighborhood bookstore, reimagined. Curated collections of timeless
              classics and hidden gems, three cozy locations, and a community of book lovers.
            </p>
          </div>

          {/* Browse links */}
          <div>
            <h3 className="font-heading text-sm font-semibold">Browse</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.browse.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="font-heading text-sm font-semibold">Company</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} ACME Co. Bookstore. A demo by{" "}
          <a
            href="https://sitemarks.ai"
            className="underline hover:text-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sitemarks AI, Inc.
          </a>
        </p>
      </div>
    </footer>
  )
}
