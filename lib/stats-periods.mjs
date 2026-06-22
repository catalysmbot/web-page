const dayFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function startOfDayUTC(date) {
  const d = new Date(date);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

export function endOfDayUTC(date) {
  const d = new Date(date);
  d.setUTCHours(23, 59, 59, 999);
  return d;
}

function yesterday(now = new Date()) {
  const d = new Date(now);
  d.setUTCDate(d.getUTCDate() - 1);
  return d;
}

function startOfMonth(now = new Date()) {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
}

function startOfWeek(now = new Date()) {
  const date = new Date(now);
  const day = date.getUTCDay();
  const diff = day === 0 ? 6 : day - 1;
  date.setUTCDate(date.getUTCDate() - diff);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}

/** Previous complete calendar week (Mon–Sun before the current week). */
export function previousWeekRange(now = new Date()) {
  const thisWeekStart = startOfWeek(now);
  const end = endOfDayUTC(new Date(thisWeekStart.getTime() - 1));
  const start = startOfWeek(end);
  return { start, end };
}

/** Current calendar week (Mon+) through yesterday. */
export function thisWeekRange(now = new Date()) {
  const start = startOfWeek(now);
  const end = endOfDayUTC(yesterday(now));
  if (end < start) {
    return { start, end: new Date(start.getTime() - 1) };
  }
  return { start, end };
}

/** Current calendar month through yesterday. */
export function thisMonthRange(now = new Date()) {
  const start = startOfMonth(now);
  const end = endOfDayUTC(yesterday(now));
  if (end < start) {
    return { start, end: new Date(start.getTime() - 1) };
  }
  return { start, end };
}

export function getStatsPeriods(now = new Date()) {
  return {
    monthly: thisMonthRange(now),
    pastWeek: previousWeekRange(now),
    weekly: thisWeekRange(now),
  };
}

export function inTimeRange(iso, start, end) {
  const ts = new Date(iso).getTime();
  return ts >= start.getTime() && ts <= end.getTime();
}

export function formatDay(date) {
  return dayFormatter.format(date);
}

export function formatPeriodLabel({ start, end }) {
  if (end < start) return "No completed days yet";
  if (formatDay(start) === formatDay(end)) return formatDay(start);
  return `${formatDay(start)} – ${formatDay(end)}`;
}

export function formatAllTimeRange(firstTradeAt, lastTradeAt) {
  if (!firstTradeAt || !lastTradeAt) return "—";
  const start = new Date(firstTradeAt);
  const end = new Date(lastTradeAt);
  if (formatDay(start) === formatDay(end)) return formatDay(start);
  return `${formatDay(start)} – ${formatDay(end)}`;
}

export function getStatsPeriodLabels(now = new Date()) {
  const periods = getStatsPeriods(now);
  return {
    monthly: formatPeriodLabel(periods.monthly),
    pastWeek: formatPeriodLabel(periods.pastWeek),
    weekly: formatPeriodLabel(periods.weekly),
  };
}

export function periodTrades(traded, range) {
  return traded.filter((b) => inTimeRange(b.ts, range.start, range.end)).length;
}

export function periodWinRate(resolved, range) {
  const inPeriod = resolved.filter((b) =>
    inTimeRange(b.resolvedAt ?? b.ts, range.start, range.end),
  );
  if (inPeriod.length === 0) return 0;
  const wins = inPeriod.filter((b) => b.outcome === "WIN").length;
  return Math.round((wins / inPeriod.length) * 1000) / 10;
}

export function periodPnlPct(resolved, range) {
  const inPeriod = resolved.filter(
    (b) => inTimeRange(b.resolvedAt ?? b.ts, range.start, range.end) && b.size > 0,
  );
  const totalStaked = inPeriod.reduce((sum, b) => sum + b.size, 0);
  const totalPnl = inPeriod.reduce((sum, b) => sum + (b.pnl ?? 0), 0);
  if (totalStaked === 0) return 0;
  return Math.round((totalPnl / totalStaked) * 1000) / 10;
}

export function allTimePnlPct(resolved) {
  const withStake = resolved.filter((b) => b.size > 0);
  const totalStaked = withStake.reduce((sum, b) => sum + b.size, 0);
  const totalPnl = withStake.reduce((sum, b) => sum + (b.pnl ?? 0), 0);
  if (totalStaked === 0) return 0;
  return Math.round((totalPnl / totalStaked) * 1000) / 10;
}
