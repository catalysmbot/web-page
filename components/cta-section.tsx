import { site } from "@/lib/site";

export function CtaSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/15 bg-gradient-to-br from-amber-400/[0.08] via-white/[0.03] to-transparent px-8 py-12 sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(251,191,36,0.12),transparent_55%)]"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-amber-300/80">
                Get involved
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Follow the bots as we ship
              </h2>
              <p className="mt-4 text-base leading-7 text-zinc-400">
                The app and staking are coming soon. For now, track live performance,
                verify trades on-chain, and stay updated on X.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/bots"
                className="inline-flex h-12 items-center justify-center rounded-full bg-amber-400 px-7 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
              >
                View live stats
              </a>
              <a
                href={site.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 px-7 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:text-white"
              >
                Follow on X
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
