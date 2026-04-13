const FALCON_URL =
  "https://narrative.agent.heisenberg.so/api/v2/semantic/retrieve/parameterized";

export const AGENTS = {
  MARKETS: 574,
  MARKET_360: 575,
  TRADES: 556,
  CANDLESTICKS: 568,
  PNL: 569,
  ORDERBOOK: 572,
  LEADERBOARD: 579,
  WALLET_360: 581,
  HEISENBERG: 584,
  SOCIAL_PULSE: 585,
  WALLET_STATS: 586,
} as const;

interface FalconRequest {
  agent_id: number;
  params: Record<string, string>;
  pagination?: { limit: number; offset: number };
  formatter_config?: { format_type: string };
}

interface FalconResponse<T> {
  timestamp: string;
  params: Record<string, string>;
  pagination: { limit: number; offset: number; has_more: boolean };
  data: { results: T[] };
}

export async function queryFalcon<T>(
  agentId: number,
  params: Record<string, string>,
  limit = 50,
  offset = 0
): Promise<FalconResponse<T>> {
  const token = process.env.FALCON_API_TOKEN;
  if (!token) throw new Error("FALCON_API_TOKEN is not set");

  const body: FalconRequest = {
    agent_id: agentId,
    params,
    pagination: { limit, offset },
    formatter_config: { format_type: "raw" },
  };

  const res = await fetch(FALCON_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Falcon API error ${res.status}: ${text}`);
  }

  return res.json();
}
