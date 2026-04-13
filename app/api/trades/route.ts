import { NextRequest, NextResponse } from "next/server";
import { queryFalcon, AGENTS } from "@/lib/falcon";
import { Trade } from "@/lib/types";

export async function GET(req: NextRequest) {
  const wallet = req.nextUrl.searchParams.get("wallet") || "ALL";
  const conditionId = req.nextUrl.searchParams.get("condition_id") || "ALL";
  const limit = req.nextUrl.searchParams.get("limit") || "50";

  try {
    const data = await queryFalcon<Trade>(
      AGENTS.TRADES,
      {
        proxy_wallet: wallet,
        condition_id: conditionId,
      },
      parseInt(limit)
    );
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
