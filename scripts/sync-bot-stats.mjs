import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import {
  getStatsPeriods,
  periodPnlPct,
  periodTrades,
  periodWinRate,
} from "../lib/stats-periods.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const outPath = resolve(root, "data/bot-stats.json");

const sources = {
  "btc-15m": resolve(root, "../catalysm-15-min/data/bet-log.jsonl"),
  "btc-15m-v2": resolve(root, "../catalysm-15-min-v2/data/bet-log.jsonl"),
};

function isExecutedTrade(bet) {
  if (bet.side === "NO_TRADE" || bet.mode !== "LIVE") return false;
  // Newer logs mark failed fills explicitly; older logs omit the field.
  if ("executed" in bet) return bet.executed === true;
  return true;
}

function aggregateStats(logPath) {
  const lines = readFileSync(logPath, "utf8").trim().split("\n").filter(Boolean);
  const bets = lines.map((line) => JSON.parse(line));
  const traded = bets.filter(isExecutedTrade);
  const resolved = traded.filter((b) => b.outcome === "WIN" || b.outcome === "LOSS");
  const wins = resolved.filter((b) => b.outcome === "WIN");
  const losses = resolved.filter((b) => b.outcome === "LOSS");
  const totalPnl = resolved.reduce((sum, b) => sum + (b.pnl ?? 0), 0);
  const winRate = resolved.length ? (wins.length / resolved.length) * 100 : 0;
  const lastTrade = traded[traded.length - 1];
  const now = new Date();
  const periods = getStatsPeriods(now);

  return {
    totalTrades: traded.length,
    wins: wins.length,
    losses: losses.length,
    winRate: Math.round(winRate * 10) / 10,
    totalPnl: Math.round(totalPnl * 100) / 100,
    monthlyTrades: periodTrades(traded, periods.monthly),
    pastWeekTrades: periodTrades(traded, periods.pastWeek),
    weeklyTrades: periodTrades(traded, periods.weekly),
    monthlyWinRate: periodWinRate(resolved, periods.monthly),
    pastWeekWinRate: periodWinRate(resolved, periods.pastWeek),
    weeklyWinRate: periodWinRate(resolved, periods.weekly),
    monthlyPnlPct: periodPnlPct(resolved, periods.monthly),
    pastWeekPnlPct: periodPnlPct(resolved, periods.pastWeek),
    weeklyPnlPct: periodPnlPct(resolved, periods.weekly),
    lastTradeAt: lastTrade?.ts ?? null,
    updatedAt: now.toISOString(),
  };
}

const existing = JSON.parse(readFileSync(outPath, "utf8"));
const next = { ...existing };

for (const [id, logPath] of Object.entries(sources)) {
  next[id] = aggregateStats(logPath);
}

writeFileSync(outPath, `${JSON.stringify(next, null, 2)}\n`);
console.log(`Updated ${outPath}`);
