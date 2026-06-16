export function AgenticBanner() {
  const steps = [
    { label: "Observe", detail: "Markets & performance" },
    { label: "Optimize", detail: "Agent-driven tuning" },
    { label: "Deploy", detail: "Updated strategies" },
  ];

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.08),transparent_50%)]"
          />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-cyan-300/80">
                Agentic by design
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Agents optimize your bots every week
              </h2>
              <p className="mt-4 text-base leading-7 text-zinc-400">
                Catalysm bots are not static scripts. Autonomous agents review
                performance, adjust parameters, and redeploy — so strategies
                evolve with the market instead of going stale.
              </p>
            </div>
            <ol className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              {steps.map((step, i) => (
                <li
                  key={step.label}
                  className="flex flex-1 items-center gap-4 rounded-2xl border border-white/[0.06] bg-[#06080f]/60 px-5 py-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-sm font-semibold text-cyan-300 ring-1 ring-inset ring-cyan-400/20">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-white">{step.label}</p>
                    <p className="text-sm text-zinc-500">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
