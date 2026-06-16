const candles = [
  { x: 24, open: 72, close: 58, high: 48, low: 78 },
  { x: 44, open: 58, close: 64, high: 52, low: 70 },
  { x: 64, open: 64, close: 48, high: 42, low: 68 },
  { x: 84, open: 48, close: 56, high: 44, low: 62 },
  { x: 104, open: 56, close: 40, high: 34, low: 60 },
  { x: 124, open: 40, close: 52, high: 36, low: 58 },
  { x: 144, open: 52, close: 38, high: 32, low: 56 },
  { x: 164, open: 38, close: 46, high: 34, low: 52 },
  { x: 184, open: 46, close: 32, high: 28, low: 50 },
  { x: 204, open: 32, close: 44, high: 28, low: 48 },
  { x: 224, open: 44, close: 36, high: 30, low: 48 },
  { x: 244, open: 36, close: 28, high: 22, low: 40 },
  { x: 264, open: 28, close: 38, high: 24, low: 44 },
  { x: 284, open: 38, close: 30, high: 26, low: 42 },
  { x: 304, open: 30, close: 22, high: 18, low: 34 },
  { x: 324, open: 22, close: 34, high: 18, low: 38 },
  { x: 344, open: 34, close: 26, high: 20, low: 38 },
  { x: 364, open: 26, close: 18, high: 14, low: 30 },
];

const linePoints =
  "24,72 44,58 64,64 84,48 104,56 124,40 144,52 164,38 184,46 204,32 224,44 244,36 264,28 284,38 304,30 324,22 344,34 364,26";

export function TradingGraphic() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none"
    >
      <div className="absolute -inset-4 rounded-3xl bg-amber-400/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e18]/90 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/15 text-xs font-bold text-amber-300">
              ₿
            </span>
            <div>
              <p className="text-sm font-medium text-white">BTC · 15m</p>
              <p className="text-xs text-zinc-500">Up / Down</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 ring-1 ring-inset ring-emerald-400/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-emerald-300">Live</span>
          </div>
        </div>

        <div className="px-4 py-4 sm:px-5">
          <div className="mb-3 flex items-baseline justify-between">
            <p className="font-[family-name:var(--font-orbitron)] text-2xl font-semibold tracking-tight text-white">
              $97,842
            </p>
            <p className="text-sm font-medium text-emerald-400">+1.24%</p>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-[#06080f]/80">
            <svg
              viewBox="0 0 388 120"
              className="h-auto w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(251,191,36,0.18)" />
                  <stop offset="100%" stopColor="rgba(251,191,36,0)" />
                </linearGradient>
                <linearGradient id="chart-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>

              {[20, 40, 60, 80, 100].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="388"
                  y2={y}
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="1"
                />
              ))}

              <polygon
                points={`${linePoints} 364,120 24,120`}
                fill="url(#chart-fill)"
              />

              <polyline
                points={linePoints}
                fill="none"
                stroke="url(#chart-line)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="hero-chart-line"
              />

              {candles.map((c) => {
                const bullish = c.close < c.open;
                const bodyTop = Math.min(c.open, c.close);
                const bodyHeight = Math.max(Math.abs(c.open - c.close), 2);
                const color = bullish ? "#34d399" : "#f87171";

                return (
                  <g key={c.x} opacity="0.55">
                    <line
                      x1={c.x}
                      y1={c.high}
                      x2={c.x}
                      y2={c.low}
                      stroke={color}
                      strokeWidth="1"
                    />
                    <rect
                      x={c.x - 4}
                      y={bodyTop}
                      width="8"
                      height={bodyHeight}
                      rx="1"
                      fill={color}
                    />
                  </g>
                );
              })}

              <circle
                cx="364"
                cy="18"
                r="4"
                fill="#fbbf24"
                className="hero-chart-pulse"
              />
              <circle cx="364" cy="18" r="8" fill="rgba(251,191,36,0.2)" />
            </svg>

            <div className="absolute bottom-2 left-3 flex gap-3 text-[10px] font-medium uppercase tracking-wider text-zinc-600">
              <span>12:00</span>
              <span>12:05</span>
              <span>12:10</span>
              <span>12:15</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-2.5">
              <p className="text-[10px] font-medium uppercase tracking-wider text-emerald-400/80">
                Up
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-orbitron)] text-lg font-semibold text-emerald-300">
                62¢
              </p>
            </div>
            <div className="rounded-xl border border-red-400/20 bg-red-400/5 px-3 py-2.5">
              <p className="text-[10px] font-medium uppercase tracking-wider text-red-400/80">
                Down
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-orbitron)] text-lg font-semibold text-red-300">
                38¢
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-lg bg-cyan-400/5 px-3 py-2 ring-1 ring-inset ring-cyan-400/10">
            <span className="flex gap-0.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1 w-1 rounded-full bg-cyan-400 hero-agent-dot"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </span>
            <p className="text-xs text-cyan-200/80">Agent optimizing strategy</p>
          </div>
        </div>
      </div>
    </div>
  );
}
