import Link from "next/link";
import Image from "next/image";
import { ComingSoonButton } from "@/components/coming-soon-button";
import { site } from "@/lib/site";

const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/bots", label: "Bots" },
  { href: "/#roadmap", label: "Roadmap" },
  { href: "/docs", label: "Docs" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#06080f]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center">
          <Image
            src="/logo-wordmark-white.png"
            alt={site.name}
            width={663}
            height={140}
            className="h-7 w-auto transition-opacity group-hover:opacity-90"
            priority
          />
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden text-sm font-medium text-zinc-400 transition hover:text-white md:inline"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.links.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm font-medium text-zinc-400 transition hover:text-white lg:inline"
          >
            X
          </a>
          <ComingSoonButton size="sm" />
        </nav>
      </div>
    </header>
  );
}
