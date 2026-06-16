import { formatPnlPct, getAggregateStats } from "@/lib/bots";

function formatUpdatedAt(iso: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export function StatsStrip() {
  const stats = getAggregateStats();
  const pnlColor =
    stats.pastWeekPnlBest > 0
      ? "text-emerald-400"
      : stats.pastWeekPnlBest < 0
        ? "text-red-400"
        : "text-white";

  const items = [
    {
      label: "Live bots",
      value: String(stats.liveBotCount),
      detail: "On Polymarket",
    },
    {
      label: "Total trades",
      value: stats.totalTrades.toLocaleString("en"),
      detail: "All-time",
    },
    {
      label: "Best past-week PnL",
      value: formatPnlPct(stats.pastWeekPnlBest),
      detail: "Across fleet",
      valueClass: pnlColor,
    },
    {
      label: "Avg past-week win rate",
      value: `${stats.avgPastWeekWinRate.toFixed(1)}%`,
      detail: "Across fleet",
    },
  ];

  return (
    <section
      aria-label="Platform statistics"
      className="border-y border-white/[0.06] bg-white/[0.02] px-6 py-10"
    >
      <div className="mx-auto max-w-6xl">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.label} className="text-center sm:text-left">
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-500">
                {item.label}
              </p>
              <p
                className={`mt-1 font-[family-name:var(--font-orbitron)] text-2xl font-semibold ${item.valueClass ?? "text-white"}`}
              >
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-zinc-600">{item.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-zinc-600 sm:text-left">
          On-chain stats · Updated {formatUpdatedAt(stats.updatedAt)} ·{" "}
          <a href="/bots" className="text-amber-300/80 transition hover:text-amber-200">
            View full performance →
          </a>
        </p>
      </div>
    </section>
  );
}
