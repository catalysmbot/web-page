import { site } from "@/lib/site";

const partners = [
  {
    name: "Polymarket",
    description: "Prediction markets",
    href: site.links.polymarket,
  },
  {
    name: "Polygon",
    description: "On-chain settlement",
    href: site.links.polygon,
  },
];

export function TrustBar() {
  return (
    <section
      aria-label="Built on"
      className="border-t border-white/[0.06] px-6 py-12"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
          Trading on
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {partners.map((partner) => (
            <li key={partner.name}>
              <a
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-3 transition hover:border-white/15 hover:bg-white/[0.04]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-sm font-bold text-zinc-300">
                  {partner.name.slice(0, 1)}
                </span>
                <span>
                  <span className="block text-sm font-medium text-zinc-200 transition group-hover:text-white">
                    {partner.name}
                  </span>
                  <span className="block text-xs text-zinc-500">{partner.description}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
