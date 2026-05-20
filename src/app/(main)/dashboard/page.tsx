"use client";

import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Archive, TrendingUp, Heart, DollarSign, Coins, FileText } from "lucide-react";
import { useCollection } from "@/hooks/useCollection";
import { useWishlist } from "@/hooks/useWishlist";
import { DashboardWidget } from "@/components/dashboard/DashboardWidget";
import { formatValue, formatDate } from "@/lib/formatters";
import { PageTransition } from "@/components/layout/PageTransition";

const COUNTRY_COLORS = ["#d4af37", "#3b82f6", "#22c55e", "#a855f7", "#f97316", "#ef4444", "#06b6d4"];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-lg text-xs" style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}>
      <div className="text-[#8888a0] mb-0.5">{label}</div>
      <div className="font-semibold tabular-nums" style={{ color: "#d4af37" }}>{payload[0].value} items</div>
    </div>
  );
}

export default function DashboardPage() {
  const { collection, stats } = useCollection();
  const { wishlist, completionPercentage } = useWishlist();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const acquisitionsOverTime = useMemo(() => {
    if (collection.length === 0) return [];
    const sorted = [...collection].sort((a, b) => new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime());
    let count = 0;
    return sorted.map((entry) => {
      count++;
      return {
        date: new Date(entry.addedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        items: count,
      };
    });
  }, [collection]);

  const countryData = useMemo(() =>
    Object.entries(stats.countryBreakdown)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 7)
      .map(([country, count]) => ({ country, count })),
    [stats.countryBreakdown]
  );

  const recentItems = useMemo(() =>
    [...collection]
      .sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime())
      .slice(0, 6),
    [collection]
  );

  const mostExpensive = useMemo(() =>
    [...collection]
      .filter((e) => e.purchasePrice)
      .sort((a, b) => (b.purchasePrice ?? 0) - (a.purchasePrice ?? 0))
      .slice(0, 5),
    [collection]
  );

  if (!mounted || collection.length === 0) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0a0a0f" }}>
          <div className="text-center max-w-sm">
            <div className="size-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
              <TrendingUp className="size-10 text-[#4a4a60]" />
            </div>
            <h2 className="text-2xl font-bold text-[#f0f0f5] mb-2">Dashboard is empty</h2>
            <p className="text-[#8888a0] mb-8 leading-relaxed">
              Add items to your collection to see analytics and activity charts.
            </p>
            <Link href="/search" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
              style={{ background: "#d4af37", color: "#0a0a0f" }}>
              Browse Catalog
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
          <div>
            <h1 className="text-2xl font-bold text-[#f0f0f5]">Dashboard</h1>
            <p className="text-sm text-[#8888a0] mt-0.5">Your collection overview</p>
          </div>

          {/* Widgets */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <DashboardWidget title="Total Items" value={stats.totalItems} icon={Archive}
              animateNumber rawNumber={stats.totalItems}
              subtitle={`${stats.categoryBreakdown.coin} coins, ${stats.categoryBreakdown.banknote} notes`} />
            <DashboardWidget title="Acquisition Cost" value={stats.acquisitionCost > 0 ? formatValue(stats.acquisitionCost) : "—"} icon={DollarSign}
              variant="gold" subtitle="Based on purchase prices" />
            <DashboardWidget title="Countries" value={Object.keys(stats.countryBreakdown).length} icon={TrendingUp}
              animateNumber rawNumber={Object.keys(stats.countryBreakdown).length}
              subtitle={stats.topCountry ? `Top: ${stats.topCountry}` : undefined} />
            <DashboardWidget title="Wishlist" value={`${completionPercentage}%`} icon={Heart}
              subtitle={`${wishlist.filter((w) => w.found).length} of ${wishlist.length} found`} />
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-5 gap-4">
            {/* Acquisitions over time */}
            <div className="lg:col-span-3 rounded-xl p-5" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
              <div className="text-sm font-semibold text-[#f0f0f5] mb-4">Collection Growth</div>
              {acquisitionsOverTime.length > 1 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={acquisitionsOverTime}>
                    <defs>
                      <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#d4af37" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2a" />
                    <XAxis dataKey="date" tick={{ fill: "#8888a0", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#8888a0", fontSize: 10 }} axisLine={false} tickLine={false} width={32} allowDecimals={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="items" stroke="#d4af37" strokeWidth={2} fill="url(#goldGrad)" isAnimationActive animationDuration={800} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-48 flex items-center justify-center text-sm text-[#4a4a60]">Add more items to see growth chart</div>
              )}
            </div>

            {/* By country */}
            <div className="lg:col-span-2 rounded-xl p-5" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
              <div className="text-sm font-semibold text-[#f0f0f5] mb-4">By Country</div>
              {countryData.length > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height={100}>
                    <PieChart>
                      <Pie data={countryData} cx="50%" cy="50%" innerRadius={28} outerRadius={48} dataKey="count" isAnimationActive animationDuration={800}>
                        {countryData.map((_, i) => <Cell key={i} fill={COUNTRY_COLORS[i % COUNTRY_COLORS.length]} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1 mt-2">
                    {countryData.slice(0, 5).map((d, i) => (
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
            {/* Most expensive */}
            <div className="rounded-xl p-5" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
              <div className="text-sm font-semibold text-[#f0f0f5] mb-4">Highest Purchase Price</div>
              {mostExpensive.length > 0 ? (
                <div className="space-y-3">
                  {mostExpensive.map((entry) => (
                    <Link key={entry.id} href={`/currency/${entry.numistaId}`} className="flex items-center gap-3 group">
                      <div className="relative size-9 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "#1e1e2a" }}>
                        {entry.snapshot.thumbnail
                          ? <Image src={entry.snapshot.thumbnail} alt={entry.snapshot.title} fill className="object-contain p-0.5" />
                          : (entry.snapshot.category === "banknote"
                              ? <FileText className="size-4 text-[#4a4a60] absolute inset-0 m-auto" />
                              : <Coins className="size-4 text-[#4a4a60] absolute inset-0 m-auto" />)
                        }
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#f0f0f5] group-hover:text-[#d4af37] transition-colors truncate">{entry.snapshot.title}</div>
                        <div className="text-xs text-[#8888a0]">{entry.snapshot.issuer} · {entry.condition}</div>
                      </div>
                      <div className="text-sm font-bold tabular-nums flex-shrink-0" style={{ color: "#d4af37" }}>
                        {formatValue(entry.purchasePrice!)}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-[#4a4a60]">No purchase prices recorded</div>
              )}
            </div>

            {/* Recent additions */}
            <div className="rounded-xl p-5" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
              <div className="text-sm font-semibold text-[#f0f0f5] mb-4">Recently Added</div>
              <div className="space-y-3">
                {recentItems.map((entry) => (
                  <Link key={entry.id} href={`/currency/${entry.numistaId}`} className="flex items-center gap-3 group">
                    <div className="relative size-9 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "#1e1e2a" }}>
                      {entry.snapshot.thumbnail
                        ? <Image src={entry.snapshot.thumbnail} alt={entry.snapshot.title} fill className="object-contain p-0.5" />
                        : (entry.snapshot.category === "banknote"
                            ? <FileText className="size-4 text-[#4a4a60] absolute inset-0 m-auto" />
                            : <Coins className="size-4 text-[#4a4a60] absolute inset-0 m-auto" />)
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#f0f0f5] group-hover:text-[#d4af37] transition-colors truncate">{entry.snapshot.title}</div>
                      <div className="text-xs text-[#8888a0]">{formatDate(entry.addedAt)}</div>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded flex-shrink-0" style={{ background: "#1e1e2a", color: "#8888a0" }}>{entry.condition}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
