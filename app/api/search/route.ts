import { NextRequest, NextResponse } from "next/server";
import { searchDirectory } from "@/lib/search";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const results = searchDirectory({
    query: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? undefined,
    city: searchParams.get("city") ?? undefined,
    state: searchParams.get("state") ?? undefined,
    kind: (searchParams.get("kind") as never) ?? "all"
  });

  return NextResponse.json({
    query: searchParams.get("q") ?? "",
    count: results.length,
    results
  });
}
