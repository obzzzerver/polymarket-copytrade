import { NextRequest, NextResponse } from "next/server";
import { queryFalcon, AGENTS } from "@/lib/falcon";
import { Market } from "@/lib/types";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug") || "";
  const closed = req.nextUrl.searchParams.get("closed") || "False";

  try {
    const data = await queryFalcon<Market>(AGENTS.MARKETS, {
      market_slug: slug,
      closed,
    });
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
