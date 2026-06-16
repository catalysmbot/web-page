import { AgenticBanner } from "@/components/agentic-banner";
import { BotCard } from "@/components/bot-card";
import { CtaSection } from "@/components/cta-section";
import { Hero } from "@/components/hero";
import { PillarCard } from "@/components/pillar-card";
import { ProductPreview } from "@/components/product-preview";
import { RoadmapSection } from "@/components/roadmap-section";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StatsStrip } from "@/components/stats-strip";
import { TrustBar } from "@/components/trust-bar";
import { liveBots } from "@/lib/bots";
import { bots, pillars } from "@/lib/site";

export default function Home() {
  const statsByBotId = Object.fromEntries(
    liveBots.map((bot) => [bot.id, bot.stats]),
  );

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StatsStrip />

        <section id="how-it-works" className="border-t border-white/[0.06] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              id="pillars-heading"
              eyebrow="What we do"
              title="Three pillars, one platform"
              description="From profitable Polymarket bots to staking yield and a lab for builders — Catalysm is the full stack for agentic trading."
            />
            <ul className="grid gap-5 md:grid-cols-3">
              {pillars.map((pillar, index) => (
                <li key={pillar.id}>
                  <PillarCard pillar={pillar} index={index} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="bots"
          className="border-t border-white/[0.06] bg-white/[0.02] px-6 py-20"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              id="bots-heading"
              eyebrow="Live bots"
              title="Running on Polymarket"
              description="Two live bots on 15-minute BTC up/down markets. Real performance stats pulled from on-chain activity."
            />
            <ul className="grid gap-5 sm:grid-cols-2 sm:items-stretch">
              {bots.map((bot) => (
                <li key={bot.id} className="h-full">
                  <BotCard bot={bot} stats={statsByBotId[bot.id]} />
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <a
                href="/bots"
                className="inline-flex h-11 items-center rounded-full border border-white/10 px-6 text-sm font-medium text-zinc-200 transition hover:border-amber-400/30 hover:text-amber-200"
              >
                View stats & wallets →
              </a>
            </div>
          </div>
        </section>

        <ProductPreview />

        <AgenticBanner />

        <RoadmapSection />

        <TrustBar />

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
