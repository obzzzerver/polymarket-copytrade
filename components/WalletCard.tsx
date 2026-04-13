"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { TrackedWallet, WalletMetrics } from "@/lib/types";

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <p className="text-xs text-zinc-500">{label}</p>
      <p className={`text-sm font-semibold ${accent ? "text-emerald-400" : "text-white"}`}>
        {value}
      </p>
    </div>
  );
}

function RiskBadge({ level }: { level: string }) {
  const color =
    level === "LOW"
      ? "bg-emerald-500/20 text-emerald-400"
      : level === "MEDIUM"
        ? "bg-yellow-500/20 text-yellow-400"
        : "bg-red-500/20 text-red-400";
  return <span className={`rounded px-2 py-0.5 text-xs font-medium ${color}`}>{level}</span>;
}

function TrendBadge({ trend }: { trend: string }) {
  const icon = trend === "improving" ? "📈" : trend === "stable" ? "➡️" : "📉";
  return <span className="text-xs">{icon} {trend}</span>;
}

export default function WalletCard({ wallet }: { wallet: TrackedWallet }) {
  const [metrics, setMetrics] = useState<WalletMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/wallets?address=${wallet.address}&window=15`)
      .then((r) => r.json())
      .then((d) => {
        const results = d?.data?.results;
        if (results?.length) setMetrics(results[0]);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [wallet.address]);

  return (
    <Link
      href={`/wallet/${wallet.address}`}
      className="block rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition hover:border-zinc-600 hover:bg-zinc-900"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{wallet.emoji}</span>
          <div>
            <h3 className="font-bold text-white">{wallet.label}</h3>
            <p className="text-xs text-zinc-500">{wallet.niche}</p>
          </div>
        </div>
        {metrics && (
          <div className="flex items-center gap-2">
            <RiskBadge level={metrics.risk_level} />
            <TrendBadge trend={metrics.performance_trend} />
          </div>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 animate-pulse rounded bg-zinc-800" />
          ))}
        </div>
      ) : metrics ? (
        <div className="grid grid-cols-4 gap-4">
          <Stat label="ROI (15d)" value={`${metrics.roi.toFixed(1)}%`} accent />
          <Stat label="Win Rate" value={`${(metrics.win_rate * 100).toFixed(1)}%`} />
          <Stat
            label="PnL (15d)"
            value={`$${metrics.total_pnl.toLocaleString("en", { maximumFractionDigits: 0 })}`}
            accent
          />
          <Stat label="Sharpe" value={metrics.sharpe_ratio?.toFixed(1) ?? "—"} />
          <Stat label="Trades" value={metrics.total_trades.toLocaleString()} />
          <Stat label="Markets" value={metrics.markets_traded.toLocaleString()} />
          <Stat label="Max DD" value={`${(metrics.max_drawdown * 100).toFixed(1)}%`} />
          <Stat label="Profit Factor" value={metrics.profit_factor.toFixed(2)} />
        </div>
      ) : (
        <p className="text-sm text-zinc-500">Failed to load metrics</p>
      )}

      <p className="mt-3 truncate font-mono text-xs text-zinc-600">{wallet.address}</p>
    </Link>
  );
}
