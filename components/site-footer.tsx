import Link from "next/link";
import { site } from "@/lib/site";

const footerLinks = [
  { href: "/bots", label: "Live bots" },
  { href: "/docs", label: "Docs" },
  { href: "/#roadmap", label: "Roadmap" },
  { href: site.links.github, label: "GitHub", external: true },
  { href: site.links.twitter, label: "X / Twitter", external: true },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-white/[0.02] px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-[family-name:var(--font-orbitron)] text-lg font-semibold text-white">
              {site.name}
            </p>
            <p className="mt-2 text-sm leading-6 text-zinc-500">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-zinc-400 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Agentic trading on Polymarket · Built on Polygon</p>
        </div>
      </div>
    </footer>
  );
}
