import { LiveBotCard } from "@/components/live-bot-card";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { allBots } from "@/lib/bots";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Bots — Catalysm",
  description:
    "Transparent performance stats and wallet addresses for every Catalysm trading bot on Polymarket.",
};

export default function BotsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="px-6 pb-16 pt-20 sm:pt-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              id="bots-page-heading"
              eyebrow="Transparency"
              title="Live bots"
              description="Every bot is tied to a public wallet. Check the stats here, then verify trades yourself on Polygonscan or Polymarket."
            />
            <ul className="grid gap-6">
              {allBots.map((bot) => (
                <li key={bot.id}>
                  <LiveBotCard bot={bot} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
