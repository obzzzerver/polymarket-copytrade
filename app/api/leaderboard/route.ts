import { NextRequest, NextResponse } from "next/server";
import { queryFalcon, AGENTS } from "@/lib/falcon";
import { LeaderboardEntry } from "@/lib/types";

export async function GET(req: NextRequest) {
  const sortBy = req.nextUrl.searchParams.get("sort_by") || "h_score";
  const minRoi = req.nextUrl.searchParams.get("min_roi_15d") || "0.1";
  const minWinRate = req.nextUrl.searchParams.get("min_win_rate_15d") || "0.5";
  const maxWinRate = req.nextUrl.searchParams.get("max_win_rate_15d") || "0.95";
  const minTrades = req.nextUrl.searchParams.get("min_total_trades_15d") || "20";
  const minPnl = req.nextUrl.searchParams.get("min_pnl_15d") || "1000";

  try {
    const data = await queryFalcon<LeaderboardEntry>(AGENTS.HEISENBERG, {
      sort_by: sortBy,
      min_roi_15d: minRoi,
      min_win_rate_15d: minWinRate,
      max_win_rate_15d: maxWinRate,
      min_total_trades_15d: minTrades,
      min_pnl_15d: minPnl,
    });
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
