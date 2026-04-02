import { NextRequest, NextResponse } from "next/server"
import { searchBooks } from "@/lib/data"
import type { BookSearchFilters } from "@/lib/types"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const q = searchParams.get("q") ?? ""
  const genre = searchParams.get("genre") ?? undefined
  const sort = searchParams.get("sort") as BookSearchFilters["sort"] ?? "title"
  const page = Number(searchParams.get("page") ?? "1")
  const limit = Number(searchParams.get("limit") ?? "12")

  const result = await searchBooks(q, { genre, sort, page, limit })
  return NextResponse.json(result)
}
