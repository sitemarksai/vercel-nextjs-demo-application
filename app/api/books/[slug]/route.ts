import { NextRequest, NextResponse } from "next/server"
import { getBookBySlug } from "@/lib/data"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const book = await getBookBySlug(slug)

  if (!book) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 })
  }

  return NextResponse.json(book)
}
