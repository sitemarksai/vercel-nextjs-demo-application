import type { Metadata } from "next"
import { Lora } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { SiteNav } from "@/components/site-nav"
import { Footer } from "@/components/footer"
import "./globals.css"

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "ACME Co. Bookstore",
    template: "%s | ACME Co. Bookstore",
  },
  description:
    "Your neighborhood bookstore, reimagined. Curated collections of timeless classics and hidden gems.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "ACME Co. Bookstore",
    description:
      "Your neighborhood bookstore, reimagined. Curated collections of timeless classics and hidden gems.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${lora.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-svh flex-col">
            <SiteNav />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
