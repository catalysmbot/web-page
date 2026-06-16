import type { ReactNode } from "react";
import type { Pillar } from "@/lib/site";

const icons: Record<Pillar["icon"], ReactNode> = {
  trade: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M3 17l6-6 4 4 8-8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 7h4v4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  stake: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M12 3v18M7 8l5-5 5 5M7 16l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  build: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

type PillarCardProps = {
  pillar: Pillar;
  index: number;
};

const pillarStatusLabels = {
  live: "Live",
  "coming-soon": "Coming soon",
} as const;

const pillarStatusStyles = {
  live: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  "coming-soon": "bg-zinc-400/10 text-zinc-300 ring-zinc-400/20",
} as const;

export function PillarCard({ pillar, index }: PillarCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition hover:border-amber-400/20 hover:bg-white/[0.04]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-amber-400/5 blur-2xl transition group-hover:bg-amber-400/10"
      />
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300 ring-1 ring-inset ring-amber-400/20">
          {icons[pillar.icon]}
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${pillarStatusStyles[pillar.status]}`}
        >
          {pillarStatusLabels[pillar.status]}
        </span>
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
        0{index + 1}
      </p>
      <h3 className="mt-2 text-lg font-medium text-white">{pillar.title}</h3>
      <p className="mt-3 text-sm leading-6 text-zinc-400">{pillar.description}</p>
    </article>
  );
}
