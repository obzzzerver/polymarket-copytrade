"use client";

import { useEffect, useState } from "react";
import type { Trade } from "@/lib/types";

function slugToLabel(slug: string): string {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .slice(0, 50);
}

export default function TradeList({ wallet }: { wallet: string }) {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/trades?wallet=${wallet}&limit=30`)
      .then((r) => r.json())
      .then((d) => {
        const results = d?.data?.results;
        if (Array.isArray(results)) setTrades(results);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [wallet]);

  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 animate-pulse rounded bg-zinc-800" />
        ))}
      </div>
    );
  }

  if (!trades.length) {
    return <p className="text-sm text-zinc-500">No trades found</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
            <th className="pb-2 pr-4">Market</th>
            <th className="pb-2 pr-4">Side</th>
            <th className="pb-2 pr-4">Outcome</th>
            <th className="pb-2 pr-4 text-right">Price</th>
            <th className="pb-2 pr-4 text-right">Size</th>
            <th className="pb-2 text-right">Value</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t, i) => (
            <tr
              key={t.id || i}
              className="border-b border-zinc-800/50 transition hover:bg-zinc-800/30"
            >
              <td className="max-w-[200px] truncate py-2 pr-4 text-zinc-300">
                {slugToLabel(t.slug)}
              </td>
              <td className="py-2 pr-4">
                <span
                  className={`rounded px-2 py-0.5 text-xs font-medium ${
                    t.side === "BUY"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {t.side}
                </span>
              </td>
              <td className="py-2 pr-4 text-zinc-400">{t.outcome}</td>
              <td className="py-2 pr-4 text-right font-mono text-zinc-300">
                {(Number(t.price) * 100).toFixed(1)}c
              </td>
              <td className="py-2 pr-4 text-right font-mono text-zinc-300">
                {Number(t.size).toFixed(0)}
              </td>
              <td className="py-2 text-right font-mono text-zinc-300">
                ${(Number(t.price) * Number(t.size)).toFixed(0)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
