"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { Currency, ConditionGrade } from "@/types";
import { CONDITION_GRADES, CONDITION_SHORT_LABELS } from "@/lib/constants";
import { formatValue } from "@/lib/formatters";

interface CustomTooltipProps {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-3 py-2 rounded-lg text-xs"
      style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}
    >
      <div className="text-[#8888a0] mb-0.5">{label}</div>
      <div className="font-semibold tabular-nums" style={{ color: "#d4af37" }}>
        {formatValue(payload[0].value)}
      </div>
    </div>
  );
}

interface ValueChartProps {
  currency: Currency;
}

type ChartMode = "history" | "condition";

export function ValueChart({ currency }: ValueChartProps) {
  const [mode, setMode] = useState<ChartMode>("history");

  const conditionData = CONDITION_GRADES.filter(
    (g) => currency.conditionValues[g] !== undefined
  ).map((g) => ({
    grade: CONDITION_SHORT_LABELS[g],
    value: currency.conditionValues[g] as number,
  }));

  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "#141419", border: "1px solid #1e1e2a" }}
    >
      {/* Toggle */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-sm font-semibold text-[#f0f0f5]">
          {mode === "history" ? "Price History" : "Value by Grade"}
        </span>
        <div
          className="flex rounded-lg overflow-hidden text-xs"
          style={{ border: "1px solid #1e1e2a" }}
        >
          {(["history", "condition"] as ChartMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="px-3 py-1.5 font-medium transition-colors"
              style={{
                background: mode === m ? "#1e1e2a" : "transparent",
                color: mode === m ? "#f0f0f5" : "#8888a0",
              }}
            >
              {m === "history" ? "History" : "By Grade"}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={200}>
        {mode === "history" ? (
          <LineChart data={currency.historicalData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2a" />
            <XAxis
              dataKey="year"
              tick={{ fill: "#8888a0", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#8888a0", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatValue(v)}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#d4af37"
              strokeWidth={2}
              dot={{ fill: "#d4af37", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#e8c84a", strokeWidth: 0 }}
              isAnimationActive
              animationDuration={800}
              animationEasing="ease-out"
            />
          </LineChart>
        ) : (
          <BarChart data={conditionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2a" />
            <XAxis
              dataKey="grade"
              tick={{ fill: "#8888a0", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#8888a0", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatValue(v)}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="value"
              radius={[4, 4, 0, 0]}
              isAnimationActive
              animationDuration={600}
              animationEasing="ease-out"
            >
              {conditionData.map((entry, i) => (
                <Cell
                  key={`cell-${i}`}
                  fill={
                    i === conditionData.length - 1
                      ? "#d4af37"
                      : `rgba(212,175,55,${0.3 + (i / conditionData.length) * 0.5})`
                  }
                />
              ))}
            </Bar>
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
