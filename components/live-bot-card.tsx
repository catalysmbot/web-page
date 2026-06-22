import {
  getPolygonscanUrl,
  getPolymarketProfileUrl,
  shortenAddress,
  type LiveBot,
} from "@/lib/bots";
import { statsPeriodRanges, formatAllTimeRange } from "@/lib/stats-periods";
import { CopyButton } from "@/components/copy-button";

const statusLabels = {
  live: "Live",
  beta: "Beta",
  "coming-soon": "Coming soon",
} as const;

const statusStyles = {
  live: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  beta: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
  "coming-soon": "bg-zinc-400/10 text-zinc-300 ring-zinc-400/20",
};

function formatPnlPct(value: number) {
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${value.toFixed(1)}%`;
}

function pnlColorClass(value: number) {
  if (value > 0) return "text-emerald-400";
  if (value < 0) return "text-red-400";
  return "text-white";
}

function formatDate(iso: string | null) {
  if (!iso) return "—";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(iso));
}

type LiveBotCardProps = {
  bot: LiveBot;
};

export function LiveBotCard({ bot }: LiveBotCardProps) {
  const hasWallet = Boolean(bot.walletAddress);
  const isComingSoon = bot.status === "coming-soon";
  const allTimeRange =
    bot.stats &&
    formatAllTimeRange(bot.stats.firstTradeAt, bot.stats.lastTradeAt);

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      <div className="border-b border-white/[0.06] px-6 py-5 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-500">
              {bot.market}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-white">{bot.name}</h2>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[bot.status]}`}
          >
            {statusLabels[bot.status]}
          </span>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-400">
          {bot.description}
        </p>
        <p className="mt-3 text-xs text-zinc-500">{bot.repo}</p>
      </div>

      {isComingSoon ? (
        <div className="px-6 py-5 sm:px-8">
          <p className="text-sm text-zinc-500">
            Wallet and performance stats will be published when this bot goes live.
          </p>
        </div>
      ) : bot.stats ? (
        <>
          <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
            <StatCell label="All-time trades" period={allTimeRange ?? undefined} value={String(bot.stats.totalTrades)} />
            <StatCell label="Monthly trades" period={statsPeriodRanges.monthly} value={String(bot.stats.monthlyTrades)} />
            <StatCell label="Past week trades" period={statsPeriodRanges.pastWeek} value={String(bot.stats.pastWeekTrades)} />
            <StatCell label="Current week trades" period={statsPeriodRanges.weekly} value={String(bot.stats.weeklyTrades)} />
            <StatCell label="All-time win rate" period={allTimeRange ?? undefined} value={`${bot.stats.winRate}%`} />
            <StatCell label="Monthly win rate" period={statsPeriodRanges.monthly} value={`${bot.stats.monthlyWinRate}%`} />
            <StatCell label="Past week win rate" period={statsPeriodRanges.pastWeek} value={`${bot.stats.pastWeekWinRate}%`} />
            <StatCell label="Current week win rate" period={statsPeriodRanges.weekly} value={`${bot.stats.weeklyWinRate}%`} />
            <StatCell
              label="All-time PnL"
              period={allTimeRange ?? undefined}
              value={formatPnlPct(bot.stats.totalPnlPct)}
              valueClass={pnlColorClass(bot.stats.totalPnlPct)}
            />
            <StatCell
              label="Monthly PnL"
              period={statsPeriodRanges.monthly}
              value={formatPnlPct(bot.stats.monthlyPnlPct)}
              valueClass={pnlColorClass(bot.stats.monthlyPnlPct)}
            />
            <StatCell
              label="Past week PnL"
              period={statsPeriodRanges.pastWeek}
              value={formatPnlPct(bot.stats.pastWeekPnlPct)}
              valueClass={pnlColorClass(bot.stats.pastWeekPnlPct)}
            />
            <StatCell
              label="Current week PnL"
              period={statsPeriodRanges.weekly}
              value={formatPnlPct(bot.stats.weeklyPnlPct)}
              valueClass={pnlColorClass(bot.stats.weeklyPnlPct)}
            />
          </div>

          <div className="px-6 py-5 sm:px-8">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-500">
              Verify on-chain
            </p>
            {hasWallet ? (
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <code className="break-all rounded-xl border border-white/[0.06] bg-[#06080f] px-4 py-3 font-mono text-sm text-amber-200/90">
                  <span className="sm:hidden">{shortenAddress(bot.walletAddress)}</span>
                  <span className="hidden sm:inline">{bot.walletAddress}</span>
                </code>
                <div className="flex flex-wrap gap-2">
                  <CopyButton value={bot.walletAddress} />
                  <a
                    href={getPolygonscanUrl(bot.walletAddress)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center rounded-lg border border-white/10 px-3 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white"
                  >
                    Polygonscan
                  </a>
                  <a
                    href={getPolymarketProfileUrl(bot.walletAddress)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center rounded-lg border border-white/10 px-3 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white"
                  >
                    Polymarket
                  </a>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-zinc-500">
                Wallet address not configured yet.
              </p>
            )}
            <p className="mt-4 text-xs text-zinc-600">
              Stats updated {formatDate(bot.stats.updatedAt)} ·{" "}
              {bot.stats.totalTrades} trades · Last trade{" "}
              {formatDate(bot.stats.lastTradeAt)} · {bot.stats.wins}W /{" "}
              {bot.stats.losses}L
            </p>
          </div>
        </>
      ) : null}
    </article>
  );
}

function StatCell({
  label,
  period,
  value,
  valueClass = "text-white",
}: {
  label: string;
  period?: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="bg-[#0a0e18] px-6 py-4">
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-500">
        {label}
      </p>
      {period ? (
        <p className="mt-0.5 text-[11px] normal-case tracking-normal text-zinc-600">
          {period}
        </p>
      ) : null}
      <p className={`mt-1 font-[family-name:var(--font-orbitron)] text-xl font-semibold ${valueClass}`}>
        {value}
      </p>
    </div>
  );
}
