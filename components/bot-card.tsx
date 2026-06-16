import Link from "next/link";
import type { Bot } from "@/lib/site";
import type { BotStats } from "@/lib/bots";
import { formatPnlPct } from "@/lib/bots";

const statusLabels: Record<Bot["status"], string> = {
  live: "Live",
  beta: "In development",
  "coming-soon": "Coming soon",
};

const statusStyles: Record<Bot["status"], string> = {
  live: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  beta: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
  "coming-soon": "bg-zinc-400/10 text-zinc-300 ring-zinc-400/20",
};

type BotCardProps = {
  bot: Bot;
  featured?: boolean;
  stats?: BotStats;
};

function pnlColorClass(value: number) {
  if (value > 0) return "text-emerald-400";
  if (value < 0) return "text-red-400";
  return "text-white";
}

export function BotCard({ bot, featured, stats }: BotCardProps) {
  const content = (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-500">
            {bot.market}
          </p>
          <h3 className="mt-1 text-xl font-medium text-white">{bot.name}</h3>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[bot.status]}`}
        >
          {statusLabels[bot.status]}
        </span>
      </div>
      <p className="mt-4 flex-1 text-sm leading-6 text-zinc-400">
        {bot.description}
      </p>
      {stats && (
        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-5">
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              Past week PnL
            </dt>
            <dd
              className={`mt-1 font-[family-name:var(--font-orbitron)] text-sm font-semibold ${pnlColorClass(stats.pastWeekPnlPct)}`}
            >
              {formatPnlPct(stats.pastWeekPnlPct)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              Win rate
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-orbitron)] text-sm font-semibold text-white">
              {stats.pastWeekWinRate}%
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              Trades
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-orbitron)] text-sm font-semibold text-white">
              {stats.totalTrades}
            </dd>
          </div>
        </dl>
      )}
      {featured && (
        <p className="mt-5 text-xs text-zinc-500">
          catalysm/catalysm-15-min
        </p>
      )}
    </>
  );

  const className = featured
    ? "group flex h-full flex-col rounded-2xl border border-amber-400/15 bg-gradient-to-br from-amber-400/[0.06] to-transparent p-8 transition hover:border-amber-400/25"
    : "group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-amber-300/30 hover:bg-white/[0.05]";

  if (bot.href) {
    return (
      <Link href={bot.href} className={className}>
        {content}
      </Link>
    );
  }

  return <article className={className}>{content}</article>;
}
