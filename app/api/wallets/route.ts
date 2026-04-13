import { NextRequest, NextResponse } from "next/server";
import { queryFalcon, AGENTS } from "@/lib/falcon";
import { WalletMetrics } from "@/lib/types";

export async function GET(req: NextRequest) {
  const address = req.nextUrl.searchParams.get("address");
  const window = req.nextUrl.searchParams.get("window") || "15";

  if (!address) {
    return NextResponse.json({ error: "address is required" }, { status: 400 });
  }

  try {
    const data = await queryFalcon<WalletMetrics>(AGENTS.WALLET_360, {
      proxy_wallet: address,
      window_days: window,
    });
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
