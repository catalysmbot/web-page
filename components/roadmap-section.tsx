import { roadmap } from "@/lib/site";

const statusLabels = {
  current: "In progress",
  upcoming: "Next",
  planned: "Planned",
} as const;

const statusStyles = {
  current: "border-amber-400/30 bg-amber-400/10 text-amber-200 ring-amber-400/20",
  upcoming: "border-cyan-400/20 bg-cyan-400/5 text-cyan-200 ring-cyan-400/15",
  planned: "border-white/10 bg-white/[0.03] text-zinc-400 ring-white/10",
} as const;

export function RoadmapSection() {
  return (
    <section id="roadmap" className="border-t border-white/[0.06] bg-white/[0.02] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-amber-300/80">
            Roadmap
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Where we are today
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-400">
            We&apos;re in the deploy-and-optimize phase — live bots first, then staking
            and the full app. Follow{" "}
            <a
              href="https://x.com/catalysm_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300/90 transition hover:text-amber-200"
            >
              @catalysm_bot
            </a>{" "}
            for updates.
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-2">
          {roadmap.map((phase, index) => (
            <li
              key={phase.id}
              className={`relative rounded-2xl border p-6 ${
                phase.status === "current"
                  ? "border-amber-400/20 bg-gradient-to-br from-amber-400/[0.06] to-transparent"
                  : "border-white/[0.08] bg-white/[0.02]"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  Phase 0{index + 1}
                </p>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[phase.status]}`}
                >
                  {statusLabels[phase.status]}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-medium text-white">{phase.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{phase.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
