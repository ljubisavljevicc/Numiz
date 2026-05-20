"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Archive,
  TrendingUp,
  Heart,
  DollarSign,
  Calendar,
} from "lucide-react";
import currenciesData from "@/data/currencies.json";
import type { Currency, ConditionGrade } from "@/types";
import { useCollection } from "@/hooks/useCollection";
import { useWishlist } from "@/hooks/useWishlist";
import { DashboardWidget } from "@/components/dashboard/DashboardWidget";
import { RarityBadge } from "@/components/currency/RarityBadge";
import { formatValue, formatDate } from "@/lib/formatters";
import { RARITY_CONFIG } from "@/lib/constants";
import { PageTransition } from "@/components/layout/PageTransition";

const currencies = currenciesData as Currency[];

const COUNTRY_COLORS = [
  "#d4af37", "#3b82f6", "#22c55e", "#a855f7", "#f97316", "#ef4444", "#06b6d4"
];

const RARITY_COLORS: Record<string, string> = {
  "Common": "#6b7280",
  "Uncommon": "#22c55e",
  "Rare": "#3b82f6",
  "Very Rare": "#a855f7",
  "Extremely Rare": "#ef4444",
};

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-lg text-xs" style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}>
      <div className="text-[#8888a0] mb-0.5">{label}</div>
      {payload.map((p) => (
        <div key={p.name} className="font-semibold tabular-nums" style={{ color: "#d4af37" }}>
          {typeof p.value === "number" && p.value > 10 ? formatValue(p.value) : p.value}
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { collection, stats } = useCollection();
  const { wishlist, completionPercentage } = useWishlist();

  const topItems = useMemo(() => {
    return collection
      .map((entry) => {
        const currency = currencies.find((c) => c.id === entry.currencyId);
        if (!currency) return null;
        const value = currency.conditionValues[entry.condition as ConditionGrade] ?? 0;
        return { entry, currency, value };
      })
      .filter(Boolean)
      .sort((a, b) => b!.value - a!.value)
      .slice(0, 5) as { entry: typeof collection[0]; currency: Currency; value: number }[];
  }, [collection]);

  const recentActivity = useMemo(() => {
    return [...collection]
      .sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime())
      .slice(0, 6)
      .map((entry) => ({
        entry,
        currency: currencies.find((c) => c.id === entry.currencyId),
      }))
      .filter((x) => x.currency);
  }, [collection]);

  const portfolioHistory = useMemo(() => {
    if (collection.length === 0) return [];
    const points: { date: string; value: number }[] = [];
    const sorted = [...collection].sort(
      (a, b) => new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime()
    );
    let cumValue = 0;
    for (const entry of sorted) {
      const currency = currencies.find((c) => c.id === entry.currencyId);
      if (!currency) continue;
      cumValue += (currency.conditionValues[entry.condition as ConditionGrade] ?? 0) * entry.quantity;
      const date = new Date(entry.addedAt);
      points.push({
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        value: cumValue,
      });
    }
    return points;
  }, [collection]);

  const countryData = useMemo(() => {
    return Object.entries(stats.countryBreakdown)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 7)
      .map(([country, count]) => ({ country, count }));
  }, [stats.countryBreakdown]);

  const rarityData = useMemo(() => {
    return Object.entries(stats.rarityBreakdown)
      .map(([rarity, count]) => ({ rarity, count: count as number }));
  }, [stats.rarityBreakdown]);

  if (collection.length === 0) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0a0a0f" }}>
          <div className="text-center max-w-sm">
            <div
              className="size-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}
            >
              <TrendingUp className="size-10 text-[#4a4a60]" />
            </div>
            <h2 className="text-2xl font-bold text-[#f0f0f5] mb-2">Dashboard is empty</h2>
            <p className="text-[#8888a0] mb-8 leading-relaxed">
              Add items to your collection to see portfolio analytics, value charts, and more.
            </p>
            <Link
              href="/collection"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
              style={{ background: "#d4af37", color: "#0a0a0f" }}
            >
              Go to Collection
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen px-4 md:px-6 py-6" style={{ background: "#0a0a0f" }}>
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-[#f0f0f5]">Dashboard</h1>
            <p className="text-sm text-[#8888a0] mt-0.5">Your collection overview</p>
          </div>

          {/* Widgets row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <DashboardWidget
              title="Total Items"
              value={stats.totalItems}
              icon={Archive}
              animateNumber
              rawNumber={stats.totalItems}
              subtitle={`${stats.typeBreakdown.coins} coins, ${stats.typeBreakdown.banknotes} notes`}
            />
            <DashboardWidget
              title="Est. Portfolio Value"
              value={formatValue(stats.estimatedValue)}
              icon={DollarSign}
              variant="gold"
              subtitle="Based on market grades"
            />
            <DashboardWidget
              title="Countries"
              value={Object.keys(stats.countryBreakdown).length}
              icon={TrendingUp}
              animateNumber
              rawNumber={Object.keys(stats.countryBreakdown).length}
              subtitle={stats.topCountry ? `Top: ${stats.topCountry}` : undefined}
            />
            <DashboardWidget
              title="Wishlist Progress"
              value={`${completionPercentage}%`}
              icon={Heart}
              subtitle={`${wishlist.filter((w) => w.found).length} of ${wishlist.length} found`}
            />
          </div>

          {/* Charts row */}
          <div className="grid lg:grid-cols-5 gap-4">
            {/* Portfolio value chart */}
            <div
              className="lg:col-span-3 rounded-xl p-5"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}
            >
              <div className="text-sm font-semibold text-[#f0f0f5] mb-4">Portfolio Value Over Time</div>
              {portfolioHistory.length > 1 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={portfolioHistory}>
                    <defs>
                      <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#d4af37" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2a" />
                    <XAxis dataKey="date" tick={{ fill: "#8888a0", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#8888a0", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v}`} width={48} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="value" stroke="#d4af37" strokeWidth={2} fill="url(#goldGrad)" isAnimationActive animationDuration={800} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-48 flex items-center justify-center text-sm text-[#4a4a60]">
                  Add more items to see portfolio history
                </div>
              )}
            </div>

            {/* Country pie chart */}
            <div
              className="lg:col-span-2 rounded-xl p-5"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}
            >
              <div className="text-sm font-semibold text-[#f0f0f5] mb-4">By Country</div>
              {countryData.length > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height={120}>
                    <PieChart>
                      <Pie
                        data={countryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={55}
                        dataKey="count"
                        isAnimationActive
                        animationDuration={800}
                      >
                        {countryData.map((entry, i) => (
                          <Cell key={entry.country} fill={COUNTRY_COLORS[i % COUNTRY_COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1 mt-2">
                    {countryData.slice(0, 4).map((d, i) => (
                      <div key={d.country} className="flex items-center gap-2">
                        <div className="size-2 rounded-full flex-shrink-0" style={{ background: COUNTRY_COLORS[i % COUNTRY_COLORS.length] }} />
                        <span className="text-xs text-[#8888a0] flex-1 truncate">{d.country}</span>
                        <span className="text-xs font-semibold text-[#f0f0f5]">{d.count}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="h-32 flex items-center justify-center text-sm text-[#4a4a60]">No data</div>
              )}
            </div>
          </div>

          {/* Bottom row */}
          <div className="grid lg:grid-cols-2 gap-4">
            {/* Top items */}
            <div
              className="rounded-xl p-5"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}
            >
              <div className="text-sm font-semibold text-[#f0f0f5] mb-4">Most Valuable Items</div>
              {topItems.length > 0 ? (
                <div className="space-y-3">
                  {topItems.map(({ entry, currency, value }) => (
                    <Link
                      key={entry.id}
                      href={`/currency/${currency.id}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#f0f0f5] group-hover:text-[#d4af37] transition-colors truncate">
                          {currency.title}
                        </div>
                        <div className="text-xs text-[#8888a0]">
                          {currency.country} · {entry.condition}
                        </div>
                      </div>
                      <div className="text-sm font-bold tabular-nums flex-shrink-0" style={{ color: "#d4af37" }}>
                        {formatValue(value)}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-[#4a4a60]">No items yet</div>
              )}
            </div>

            {/* Rarity distribution */}
            <div
              className="rounded-xl p-5"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}
            >
              <div className="text-sm font-semibold text-[#f0f0f5] mb-4">Rarity Distribution</div>
              {rarityData.length > 0 ? (
                <div className="space-y-2.5">
                  {rarityData.map(({ rarity, count }) => {
                    const total = stats.totalItems;
                    const pct = total > 0 ? (count / total) * 100 : 0;
                    const color = RARITY_COLORS[rarity] ?? "#8888a0";
                    return (
                      <div key={rarity}>
                        <div className="flex items-center justify-between mb-1">
                          <RarityBadge rarity={rarity as any} size="sm" />
                          <span className="text-xs font-semibold text-[#f0f0f5]">{count}</span>
                        </div>
                        <div className="h-1.5 rounded-full" style={{ background: "#1e1e2a" }}>
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{ width: `${pct}%`, background: color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-sm text-[#4a4a60]">No data</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
