"use client";

import type { ForecastPoint } from "@/lib/types";
import { formatPrice } from "@/lib/format";

type ForecastChartProps = {
  predictions: ForecastPoint[];
  currentPrice: number;
};

export function ForecastChart({ predictions, currentPrice }: ForecastChartProps) {
  const allPoints = [{ month: "Now", price: currentPrice }, ...predictions];
  const prices = allPoints.map((p) => p.price);
  const min = Math.min(...prices) * 0.98;
  const max = Math.max(...prices) * 1.02;
  const range = max - min || 1;

  const width = 600;
  const height = 220;
  const padding = { top: 20, right: 20, bottom: 40, left: 60 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const coords = allPoints.map((point, i) => ({
    x: padding.left + (i / (allPoints.length - 1)) * chartW,
    y: padding.top + chartH - ((point.price - min) / range) * chartH,
    ...point,
  }));

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${padding.top + chartH} L ${coords[0].x} ${padding.top + chartH} Z`;

  const isUp = predictions[predictions.length - 1].price > currentPrice;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[400px] animate-draw-chart"
        aria-label="6-month price forecast chart"
      >
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isUp ? "#10b981" : "#ef4444"} stopOpacity="0.3" />
            <stop offset="100%" stopColor={isUp ? "#10b981" : "#ef4444"} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((pct) => {
          const y = padding.top + chartH * (1 - pct);
          const price = min + range * pct;
          return (
            <g key={pct}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="rgba(255,255,255,0.05)"
                strokeDasharray="4 4"
              />
              <text x={padding.left - 8} y={y + 4} textAnchor="end" fill="#71717a" fontSize="10">
                {formatPrice(price)}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#chartGradient)" className="animate-fade-in" />
        <path
          d={linePath}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="chart-line"
        />

        {coords.map((c, i) => (
          <g key={c.month}>
            <circle
              cx={c.x}
              cy={c.y}
              r={i === 0 ? 5 : 4}
              fill={i === 0 ? "#10b981" : "#060b14"}
              stroke="#10b981"
              strokeWidth="2"
              className="animate-pop-in"
              style={{ animationDelay: `${i * 100 + 600}ms` }}
            />
            <text
              x={c.x}
              y={height - 10}
              textAnchor="middle"
              fill="#71717a"
              fontSize="11"
            >
              {c.month}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
