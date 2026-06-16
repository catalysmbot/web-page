import botStats from "@/data/bot-stats.json";

export type BotStats = {
  totalTrades: number;
  wins: number;
  losses: number;
  winRate: number;
  monthlyTrades: number;
  pastWeekTrades: number;
  weeklyTrades: number;
  monthlyWinRate: number;
  pastWeekWinRate: number;
  weeklyWinRate: number;
  totalPnl: number;
  monthlyPnlPct: number;
  weeklyPnlPct: number;
  pastWeekPnlPct: number;
  lastTradeAt: string | null;
  updatedAt: string;
};

export type LiveBot = {
  id: string;
  name: string;
  market: string;
  description: string;
  status: "live" | "beta" | "coming-soon";
  repo: string;
  walletAddress: string;
  stats?: BotStats;
};

const botEntries: LiveBot[] = [
  {
    id: "btc-15m",
    name: "15-Min BTC",
    market: "BTC · 15m up/down",
    description:
      "Flagship Polymarket bot trading short-interval Bitcoin direction markets with agent-tuned parameters.",
    status: "live",
    repo: "catalysm/catalysm-15-min",
    walletAddress: "0x91FF0781E017bEB98650273622c2235077a884c7",
    stats: botStats["btc-15m"],
  },
  {
    id: "btc-15m-v2",
    name: "15-Min BTC v2",
    market: "BTC · 15m up/down",
    description:
      "Second live instance — experimental parameter set running in parallel for strategy comparison.",
    status: "live",
    repo: "vibeCoding/catalysm/catalysm-15-min-v2",
    walletAddress: "0xF83582e73bcd5cC8D136f146e7e713d6Df05391c",
    stats: botStats["btc-15m-v2"],
  },
  {
    id: "btc-15m-mispricing",
    name: "15-Min BTC Mispricing",
    market: "BTC · 15m up/down",
    description:
      "Mispricing-focused strategy that targets short-lived inefficiencies in 15-minute BTC direction markets.",
    status: "coming-soon",
    repo: "vibeCoding/catalysm/catalysm-15-min-mispricing",
    walletAddress: "",
  },
];

export type LiveBotWithStats = LiveBot & { stats: BotStats };

export const liveBots: LiveBotWithStats[] = botEntries
  .filter((bot): bot is LiveBotWithStats => bot.status === "live" && Boolean(bot.stats))
  .sort((a, b) => b.stats.monthlyPnlPct - a.stats.monthlyPnlPct);

export const allBots: LiveBot[] = [
  ...liveBots,
  ...botEntries.filter((bot) => bot.status === "coming-soon"),
];

export function getPolygonscanUrl(address: string) {
  return `https://polygonscan.com/address/${address}`;
}

export function getPolymarketProfileUrl(address: string) {
  return `https://polymarket.com/profile/${address}`;
}

export function shortenAddress(address: string) {
  if (!address || address.length < 10) return address;
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export function formatPnlPct(value: number) {
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${value.toFixed(1)}%`;
}

export function getAggregateStats() {
  const totalTrades = liveBots.reduce((sum, bot) => sum + bot.stats.totalTrades, 0);
  const pastWeekPnlBest = Math.max(...liveBots.map((bot) => bot.stats.pastWeekPnlPct));
  const pastWeekWinRates = liveBots.map((bot) => bot.stats.pastWeekWinRate);
  const avgPastWeekWinRate =
    pastWeekWinRates.reduce((sum, rate) => sum + rate, 0) / pastWeekWinRates.length;
  const latestUpdate = liveBots.reduce((latest, bot) => {
    const updated = new Date(bot.stats.updatedAt).getTime();
    return updated > latest ? updated : latest;
  }, 0);

  return {
    liveBotCount: liveBots.length,
    totalTrades,
    pastWeekPnlBest,
    avgPastWeekWinRate,
    updatedAt: new Date(latestUpdate).toISOString(),
  };
}
