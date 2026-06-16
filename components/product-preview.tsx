import Link from "next/link";
import { formatPnlPct, liveBots } from "@/lib/bots";

export function ProductPreview() {
  const topBot = liveBots[0];

  return (
    <section className="border-t border-white/[0.06] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-amber-300/80">
              Transparency
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Every bot, fully verifiable
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-400">
              Catalysm publishes wallet addresses and live performance stats. Check
              the numbers here, then confirm every trade yourself on Polygonscan or
              Polymarket.
            </p>
            <Link
              href="/bots"
              className="mt-8 inline-flex h-11 items-center rounded-full border border-white/10 px-6 text-sm font-medium text-zinc-200 transition hover:border-amber-400/30 hover:text-amber-200"
            >
              Open bot dashboard →
            </Link>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-amber-400/10 blur-3xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e18]/95 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
                <p className="text-sm font-medium text-white">Catalysm · Bot dashboard</p>
                <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
                  Preview
                </span>
              </div>
              <div className="space-y-px bg-white/[0.06]">
                <div className="grid grid-cols-3 gap-px bg-white/[0.06]">
                  {[
                    { label: "Monthly PnL", value: formatPnlPct(topBot.stats.monthlyPnlPct) },
                    { label: "Win rate", value: `${topBot.stats.monthlyWinRate}%` },
                    { label: "Trades", value: String(topBot.stats.monthlyTrades) },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-[#0a0e18] px-4 py-4">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                        {stat.label}
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-orbitron)] text-lg font-semibold text-white">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="bg-[#0a0e18] px-5 py-4">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-500">
                    Wallet
                  </p>
                  <code className="mt-2 block truncate font-mono text-sm text-amber-200/90">
                    {topBot.walletAddress}
                  </code>
                  <p className="mt-3 text-xs text-zinc-600">
                    {topBot.name} · {topBot.stats.totalTrades} total trades
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
