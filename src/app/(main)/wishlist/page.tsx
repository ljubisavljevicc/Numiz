"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Plus, Check, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import currenciesData from "@/data/currencies.json";
import type { Currency, ConditionGrade } from "@/types";
import { useWishlist } from "@/hooks/useWishlist";
import { CONDITION_SHORT_LABELS, PRIORITY_CONFIG, RARITY_CONFIG } from "@/lib/constants";
import { formatValue } from "@/lib/formatters";
import { RarityBadge } from "@/components/currency/RarityBadge";
import { CoinPlaceholder } from "@/components/currency/CoinPlaceholder";
import { PageTransition } from "@/components/layout/PageTransition";

const currencies = currenciesData as Currency[];

function CircularProgress({ percentage }: { percentage: number }) {
  const r = 40;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percentage / 100) * circ;

  return (
    <div className="relative size-24">
      <svg width="96" height="96" viewBox="0 0 96 96" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="48" cy="48" r={r} fill="none" stroke="#1e1e2a" strokeWidth="6" />
        <motion.circle
          cx="48"
          cy="48"
          r={r}
          fill="none"
          stroke="#d4af37"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold tabular-nums" style={{ color: "#d4af37" }}>
          {percentage}%
        </span>
      </div>
    </div>
  );
}

type Filter = "all" | "high" | "medium" | "low" | "found";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, toggleFound, completionPercentage, totalBudgetNeeded } = useWishlist();
  const [filter, setFilter] = useState<Filter>("all");

  const entriesWithCurrency = wishlist
    .map((entry) => {
      const currency = currencies.find((c) => c.id === entry.currencyId);
      if (!currency) return null;
      const targetValue = entry.maxBudget ?? currency.conditionValues[entry.targetCondition as ConditionGrade] ?? 0;
      return { entry, currency, targetValue };
    })
    .filter(Boolean) as { entry: typeof wishlist[0]; currency: Currency; targetValue: number }[];

  const filtered = entriesWithCurrency.filter(({ entry }) => {
    if (filter === "all") return !entry.found;
    if (filter === "found") return entry.found;
    return entry.priority === filter && !entry.found;
  });

  if (wishlist.length === 0) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0a0a0f" }}>
          <div className="text-center max-w-sm">
            <div
              className="size-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}
            >
              <Heart className="size-10 text-[#4a4a60]" />
            </div>
            <h2 className="text-2xl font-bold text-[#f0f0f5] mb-2">Wishlist is empty</h2>
            <p className="text-[#8888a0] mb-8 leading-relaxed">
              Browse the catalog and add items you want to acquire to track your hunting progress.
            </p>
            <Link
              href="/search"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
              style={{ background: "#d4af37", color: "#0a0a0f" }}
            >
              <Plus className="size-4" />
              Browse Catalog
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  const found = wishlist.filter((w) => w.found).length;

  return (
    <PageTransition>
      <div className="min-h-screen px-4 md:px-6 py-6" style={{ background: "#0a0a0f" }}>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#f0f0f5]">Wishlist</h1>
              <p className="text-sm text-[#8888a0] mt-0.5">
                {wishlist.length} {wishlist.length === 1 ? "item" : "items"} · {found} found
              </p>
            </div>
            {/* Progress ring */}
            <div className="flex flex-col items-center">
              <CircularProgress percentage={completionPercentage} />
              <span className="text-[10px] text-[#8888a0] mt-1">Complete</span>
            </div>
          </div>

          {/* Budget summary */}
          {totalBudgetNeeded > 0 && (
            <div
              className="flex items-center justify-between p-4 rounded-xl mb-5"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}
            >
              <div>
                <div className="text-xs text-[#8888a0]">Budget needed</div>
                <div className="text-xl font-bold tabular-nums" style={{ color: "#d4af37" }}>
                  {formatValue(totalBudgetNeeded)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-[#8888a0]">Items remaining</div>
                <div className="text-xl font-bold text-[#f0f0f5]">{wishlist.length - found}</div>
              </div>
            </div>
          )}

          {/* Filter tabs */}
          <div className="flex gap-1 mb-5 p-1 rounded-xl" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
            {(["all", "high", "medium", "low", "found"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all capitalize"
                style={{
                  background: filter === f ? "#1e1e2a" : "transparent",
                  color: filter === f ? "#f0f0f5" : "#8888a0",
                }}
              >
                {f === "all" ? "Hunting" : f === "found" ? "Found" : `${f.charAt(0).toUpperCase() + f.slice(1)} Priority`}
              </button>
            ))}
          </div>

          {/* Items */}
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-sm text-[#4a4a60]">
              No items in this filter
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence>
                {filtered.map(({ entry, currency, targetValue }) => {
                  const priorityConfig = PRIORITY_CONFIG[entry.priority];
                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center gap-4 p-4 rounded-xl"
                      style={{
                        background: entry.found ? "rgba(34,197,94,0.06)" : "#141419",
                        border: `1px solid ${entry.found ? "rgba(34,197,94,0.2)" : priorityConfig.borderColor}`,
                        borderLeft: `3px solid ${entry.found ? "#4ade80" : priorityConfig.color}`,
                      }}
                    >
                      {/* Coin placeholder */}
                      <div className="relative size-14 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "#1e1e2a" }}>
                        <CoinPlaceholder
                          denomination={currency.denomination}
                          year={currency.year}
                          material={currency.material}
                          type={currency.type}
                          size={56}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <Link href={`/currency/${currency.id}`} className="text-sm font-semibold text-[#f0f0f5] hover:text-[#d4af37] transition-colors block truncate">
                          {currency.title}
                        </Link>
                        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                          <span className="text-xs text-[#8888a0]">{currency.country}</span>
                          <span
                            className="text-[10px] font-medium px-1.5 py-0.5 rounded"
                            style={{ background: "#1e1e2a", color: "#8888a0" }}
                          >
                            Target: {CONDITION_SHORT_LABELS[entry.targetCondition]}
                          </span>
                          <span
                            className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                            style={{ background: `${priorityConfig.color}18`, color: priorityConfig.color, border: `1px solid ${priorityConfig.borderColor}` }}
                          >
                            {entry.priority.charAt(0).toUpperCase() + entry.priority.slice(1)}
                          </span>
                        </div>
                      </div>

                      {/* Value */}
                      <div className="text-right flex-shrink-0">
                        {targetValue > 0 && (
                          <div className="text-sm font-bold tabular-nums" style={{ color: "#d4af37" }}>
                            {formatValue(targetValue)}
                          </div>
                        )}
                        <RarityBadge rarity={currency.rarity} size="sm" />
                      </div>

                      {/* Actions */}
                      <div className="flex gap-1 flex-shrink-0">
                        <button
                          onClick={() => {
                            toggleFound(entry.id);
                            toast.success(entry.found ? "Marked as hunting" : "Marked as found!");
                          }}
                          className="p-2 rounded-lg transition-colors"
                          style={{
                            background: entry.found ? "rgba(34,197,94,0.15)" : "#1e1e2a",
                            border: `1px solid ${entry.found ? "rgba(34,197,94,0.3)" : "#2a2a38"}`,
                            color: entry.found ? "#4ade80" : "#8888a0",
                          }}
                          title={entry.found ? "Mark as not found" : "Mark as found"}
                        >
                          <Check className="size-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            removeFromWishlist(entry.id);
                            toast.success("Removed from wishlist");
                          }}
                          className="p-2 rounded-lg text-[#8888a0] hover:text-red-400 transition-colors"
                          style={{ background: "#1e1e2a", border: "1px solid #2a2a38" }}
                        >
                          <X className="size-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
