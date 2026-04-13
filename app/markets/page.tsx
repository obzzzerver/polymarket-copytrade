"use client";

import { useState } from "react";
import type { Market } from "@/lib/types";

export default function MarketsPage() {
  const [query, setQuery] = useState("");
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/markets?slug=${encodeURIComponent(query)}`);
      const d = await res.json();
      setMarkets(d?.data?.results ?? []);
    } catch {
      setMarkets([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Market Explorer</h1>
        <p className="text-sm text-zinc-500">
          Search Polymarket markets by keyword
        </p>
      </div>

      <form onSubmit={search} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search markets... (e.g. nba, bitcoin, trump)"
          className="flex-1 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-emerald-600 px-6 py-2 text-sm font-medium text-white transition hover:bg-emerald-500 disabled:opacity-50"
        >
          {loading ? "..." : "Search"}
        </button>
      </form>

      {loading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-lg bg-zinc-800" />
          ))}
        </div>
      ) : markets.length > 0 ? (
        <div className="space-y-2">
          {markets.map((m, i) => (
            <div
              key={m.condition_id || i}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition hover:border-zinc-600"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-white">{m.question}</h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    {m.side_a_outcome} vs {m.side_b_outcome}
                  </p>
                </div>
                <div className="ml-4 text-right">
                  <p className="text-sm font-medium text-emerald-400">
                    ${Number(m.volume_total).toLocaleString("en", { maximumFractionDigits: 0 })}
                  </p>
                  <p className="text-xs text-zinc-500">volume</p>
                </div>
              </div>
              <div className="mt-2 flex gap-4 text-xs text-zinc-500">
                <span>{m.closed ? "Closed" : "Open"}</span>
                <span>Slug: {m.slug}</span>
                {m.end_date && (
                  <span>
                    Ends: {new Date(Number(m.end_date) * 1000).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : searched ? (
        <p className="text-sm text-zinc-500">No markets found for &quot;{query}&quot;</p>
      ) : null}
    </div>
  );
}
