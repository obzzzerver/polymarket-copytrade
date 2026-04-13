"use client";

import WalletCard from "@/components/WalletCard";
import TradeList from "@/components/TradeList";
import { TRACKED_WALLETS } from "@/lib/types";
import { useState } from "react";

export default function Dashboard() {
  const [selectedWallet, setSelectedWallet] = useState(TRACKED_WALLETS[0].address);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-zinc-500">
          Tracking {TRACKED_WALLETS.length} elite Polymarket wallets
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-sm font-medium text-zinc-400">Tracked Wallets</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {TRACKED_WALLETS.map((w) => (
            <WalletCard key={w.address} wallet={w} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-medium text-zinc-400">Recent Trades</h2>
        <div className="mb-3 flex gap-2">
          {TRACKED_WALLETS.map((w) => (
            <button
              key={w.address}
              onClick={() => setSelectedWallet(w.address)}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                selectedWallet === w.address
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }`}
            >
              {w.emoji} {w.label}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <TradeList key={selectedWallet} wallet={selectedWallet} />
        </div>
      </section>
    </div>
  );
}
