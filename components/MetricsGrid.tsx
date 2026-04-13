import type { WalletMetrics } from "@/lib/types";

interface MetricCardProps {
  label: string;
  value: string;
  sub?: string;
  color?: string;
}

function MetricCard({ label, value, sub, color = "text-white" }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
      <p className="mb-1 text-xs text-zinc-500">{label}</p>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
      {sub && <p className="mt-1 text-xs text-zinc-500">{sub}</p>}
    </div>
  );
}

export default function MetricsGrid({ m }: { m: WalletMetrics }) {
  const pnlColor = m.total_pnl >= 0 ? "text-emerald-400" : "text-red-400";

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <MetricCard
        label="Total PnL"
        value={`$${m.total_pnl.toLocaleString("en", { maximumFractionDigits: 0 })}`}
        color={pnlColor}
      />
      <MetricCard
        label="ROI"
        value={`${m.roi.toFixed(1)}%`}
        color="text-emerald-400"
      />
      <MetricCard
        label="Win Rate"
        value={`${(m.win_rate * 100).toFixed(1)}%`}
        sub={`${m.total_trades} trades`}
      />
      <MetricCard
        label="Sharpe Ratio"
        value={m.sharpe_ratio?.toFixed(2) ?? "—"}
        sub={`Sortino: ${m.sortino_ratio?.toFixed(1) ?? "—"}`}
      />
      <MetricCard
        label="Max Drawdown"
        value={`${(m.max_drawdown * 100).toFixed(1)}%`}
        color={m.max_drawdown > 0.2 ? "text-yellow-400" : "text-white"}
      />
      <MetricCard
        label="Profit Factor"
        value={m.profit_factor.toFixed(2)}
        color={m.profit_factor > 1.5 ? "text-emerald-400" : "text-white"}
      />
      <MetricCard
        label="Calmar Ratio"
        value={m.calmar_ratio?.toFixed(1) ?? "—"}
      />
      <MetricCard
        label="Markets Traded"
        value={m.markets_traded.toLocaleString()}
        sub={`Diversity: ${m.category_diversity_score.toFixed(2)}`}
      />
      <MetricCard
        label="Avg Position"
        value={`$${m.avg_position_size.toLocaleString("en", { maximumFractionDigits: 0 })}`}
      />
      <MetricCard
        label="Best Trade"
        value={`$${m.best_trade.toLocaleString("en", { maximumFractionDigits: 0 })}`}
        color="text-emerald-400"
      />
      <MetricCard
        label="Worst Trade"
        value={`$${m.worst_trade.toLocaleString("en", { maximumFractionDigits: 0 })}`}
        color="text-red-400"
      />
      <MetricCard
        label="Risk Level"
        value={m.risk_level}
        sub={`Score: ${m.combined_risk_score}/100`}
        color={
          m.risk_level === "LOW"
            ? "text-emerald-400"
            : m.risk_level === "MEDIUM"
              ? "text-yellow-400"
              : "text-red-400"
        }
      />
    </div>
  );
}
