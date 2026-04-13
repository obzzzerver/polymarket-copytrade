"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import MetricsGrid from "@/components/MetricsGrid";
import TradeList from "@/components/TradeList";
import { TRACKED_WALLETS, type WalletMetrics } from "@/lib/types";
import Link from "next/link";

export default function WalletPage() {
  const { address } = useParams<{ address: string }>();
  const [metrics, setMetrics] = useState<WalletMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  const tracked = TRACKED_WALLETS.find((w) => w.address === address);

  useEffect(() => {
    if (!address) return;
    fetch(`/api/wallets?address=${address}&window=15`)
      .then((r) => r.json())
      .then((d) => {
        const results = d?.data?.results;
        if (results?.length) setMetrics(results[0]);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [address]);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-sm text-zinc-500 transition hover:text-white">
          ← Back to Dashboard
        </Link>
        <div className="mt-2 flex items-center gap-3">
          {tracked && <span className="text-3xl">{tracked.emoji}</span>}
          <div>
            <h1 className="text-2xl font-bold">
              {tracked?.label ?? "Wallet"}
            </h1>
            <p className="font-mono text-sm text-zinc-500">{address}</p>
          </div>
        </div>
        {tracked && (
          <p className="mt-1 text-sm text-zinc-400">Niche: {tracked.niche}</p>
        )}
      </div>

      <section>
        <h2 className="mb-3 text-sm font-medium text-zinc-400">
          Performance Metrics (15-day window)
        </h2>
        {loading ? (
          <div className="grid grid-cols-4 gap-3">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-lg bg-zinc-800" />
            ))}
          </div>
        ) : metrics ? (
          <>
            <MetricsGrid m={metrics} />

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <FlagCard
                label="Sybil Risk"
                value={metrics.sybil_risk_flag}
              />
              <FlagCard
                label="Timing Anomaly"
                value={metrics.timing_anomaly_flag}
              />
              <FlagCard
                label="Suspicious Win Rate"
                value={metrics.suspicious_win_rate_flag}
              />
              <FlagCard
                label="Position Size Volatility"
                value={metrics.position_size_volatility_flag}
              />
            </div>
          </>
        ) : (
          <p className="text-zinc-500">Failed to load metrics</p>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-sm font-medium text-zinc-400">Recent Trades</h2>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <TradeList wallet={address} />
        </div>
      </section>
    </div>
  );
}

function FlagCard({ label, value }: { label: string; value: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3">
      <span className="text-sm text-zinc-400">{label}</span>
      <span
        className={`rounded px-2 py-0.5 text-xs font-medium ${
          value
            ? "bg-red-500/20 text-red-400"
            : "bg-emerald-500/20 text-emerald-400"
        }`}
      >
        {value ? "FLAGGED" : "CLEAN"}
      </span>
    </div>
  );
}
