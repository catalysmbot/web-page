export const site = {
  name: "Catalysm",
  tagline: "Profitable agentic bots for Polymarket.",
  description:
    "We build autonomous trading agents that profit on crypto up/down markets, let you stake for yield, and open the platform for anyone to experiment with their own bots.",
  mission:
    "Make profitable bots — continuously optimized by agents, every week.",
  links: {
    twitter: "https://x.com/catalysm_bot",
    github: "https://github.com/catalysm/catalysm-15-min",
    polymarket: "https://polymarket.com",
    polygon: "https://polygon.technology",
  },
} as const;

export type RoadmapPhase = {
  id: string;
  title: string;
  description: string;
  status: "current" | "upcoming" | "planned";
};

export const roadmap: RoadmapPhase[] = [
  {
    id: "deploy-bots",
    title: "Deploy live bots",
    description:
      "Ship autonomous trading agents on Polymarket with transparent on-chain performance.",
    status: "current",
  },
  {
    id: "optimize-scale",
    title: "Optimize & scale",
    description:
      "Expand markets, refine agent-driven parameter tuning, and grow the bot fleet.",
    status: "current",
  },
  {
    id: "staking",
    title: "Staking & yield",
    description:
      "Deposit into live bots and earn a share of returns as strategies compound.",
    status: "planned",
  },
  {
    id: "platform",
    title: "App & builder platform",
    description:
      "Launch the Catalysm app and open the platform for creators to build their own agents.",
    status: "planned",
  },
];

export type Pillar = {
  id: string;
  title: string;
  description: string;
  icon: "trade" | "stake" | "build";
  status: "live" | "coming-soon";
};

export type Bot = {
  id: string;
  name: string;
  description: string;
  market: string;
  href?: string;
  status: "live" | "beta" | "coming-soon";
};

export const pillars: Pillar[] = [
  {
    id: "trade",
    title: "Trade on Polymarket",
    description:
      "Agentic bots that profit on crypto up/down markets — starting with 15-minute BTC intervals.",
    icon: "trade",
    status: "live",
  },
  {
    id: "stake",
    title: "Stake for yield",
    description:
      "Deposit into live bots and earn a share of returns as strategies compound over time.",
    icon: "stake",
    status: "coming-soon",
  },
  {
    id: "build",
    title: "Build your own",
    description:
      "A platform for creators to spin up, test, and iterate on their own trading agents.",
    icon: "build",
    status: "coming-soon",
  },
];

export const bots: Bot[] = [
  {
    id: "btc-15m",
    name: "15-Min BTC",
    market: "BTC · 15m up/down",
    description:
      "Our flagship Polymarket bot — trades short-interval Bitcoin direction markets with agent-tuned parameters.",
    status: "live",
    href: "/bots",
  },
  {
    id: "btc-15m-v2",
    name: "15-Min BTC v2",
    market: "BTC · 15m up/down",
    description:
      "Second live instance running an experimental parameter set in parallel.",
    status: "live",
    href: "/bots",
  },
  {
    id: "btc-15m-mispricing",
    name: "15-Min BTC Mispricing",
    market: "BTC · 15m up/down",
    description:
      "Mispricing-focused strategy targeting short-lived inefficiencies in BTC direction markets.",
    status: "coming-soon",
    href: "/bots",
  },
];
