export interface WalletMetrics {
  proxy_wallet: string;
  total_trades: number;
  win_rate: number;
  total_pnl: number;
  roi: number;
  best_trade: number;
  worst_trade: number;
  sharpe_ratio: number | null;
  sortino_ratio: number | null;
  calmar_ratio: number | null;
  max_drawdown: number;
  profit_factor: number;
  markets_traded: number;
  avg_position_size: number;
  category_diversity_score: number;
  performance_trend: "improving" | "stable" | "declining";
  equity_curve_pattern: string;
  sybil_risk_flag: boolean;
  timing_anomaly_flag: boolean;
  suspicious_win_rate_flag: boolean;
  position_size_volatility_flag: boolean;
  risk_level: "LOW" | "MEDIUM" | "HIGH";
  combined_risk_score: number;
  total_volume?: number;
}

export interface LeaderboardEntry {
  leaderboard_rank: number;
  wallet: string;
  tier: "Elite" | "Sharp" | "Solid" | "Emerging";
  h_score: string;
  roi_pct_15d: string;
  win_rate_pct_15d: string;
  sharpe_ratio_15d: string;
  total_pnl_15d: string;
  total_trades_15d: number;
  total_volume_15d: string;
  markets_traded_15d: number;
  trajectory: "improving" | "stable" | "declining";
}

export interface Trade {
  id: string;
  condition_id: string;
  slug: string;
  outcome: string;
  token_id: string;
  side: "BUY" | "SELL";
  price: number;
  size: number;
  proxy_wallet: string;
  timestamp: string;
  transaction_hash: string;
}

export interface Market {
  question: string;
  slug: string;
  event_slug: string;
  condition_id: string;
  side_a_outcome: string;
  side_b_outcome: string;
  side_a_token_id: string;
  side_b_token_id: string;
  volume_total: number;
  start_date: string;
  end_date: string;
  closed: boolean;
  winning_outcome: string | null;
}

export interface TrackedWallet {
  address: string;
  label: string;
  niche: string;
  emoji: string;
}

export const TRACKED_WALLETS: TrackedWallet[] = [
  {
    address: "0x67bb64fac5252df3f61ee2d91a4b1350e40eb6ef",
    label: "CS2 Sniper",
    niche: "CS2 Esports",
    emoji: "🎮",
  },
  {
    address: "0x397e4f7fae63e68fd7be7f318793f3fc4de43d84",
    label: "Football Pro",
    niche: "Football (MLS, LATAM)",
    emoji: "⚽",
  },
];
