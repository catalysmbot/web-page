import { site } from "@/lib/site";
import { TradingGraphic } from "@/components/trading-graphic";
import { ComingSoonButton } from "@/components/coming-soon-button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20 sm:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,191,36,0.15),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-1.5 text-sm text-amber-200/90">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
            </span>
            Agentic · Weekly optimization
          </div>
          <h1 className="mt-8 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Profitable bots for{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Polymarket
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-400 sm:text-xl">
            {site.description}
          </p>
          <p className="mt-4 text-base font-medium text-zinc-300">
            {site.mission}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ComingSoonButton />
            <a
              href="/bots"
              className="inline-flex h-12 items-center rounded-full bg-amber-400 px-7 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              View live stats
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center rounded-full border border-white/10 px-7 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:text-white"
            >
              How it works
            </a>
          </div>
        </div>

        <TradingGraphic />
      </div>
    </section>
  );
}
