"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Archive,
  TrendingUp,
  TrendingDown,
  Edit3,
  Trash2,
  Grid3X3,
  List,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import currenciesData from "@/data/currencies.json";
import type { Currency, ConditionGrade } from "@/types";
import { useCollection } from "@/hooks/useCollection";
import { CONDITION_SHORT_LABELS, RARITY_CONFIG } from "@/lib/constants";
import { formatValue, getProfitLoss } from "@/lib/formatters";
import { RarityBadge } from "@/components/currency/RarityBadge";
import { CoinPlaceholder } from "@/components/currency/CoinPlaceholder";
import { AddToCollectionDialog } from "@/components/collection/AddToCollectionDialog";
import { PageTransition } from "@/components/layout/PageTransition";

const currencies = currenciesData as Currency[];

export default function CollectionPage() {
  const { collection, removeFromCollection, stats } = useCollection();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [editEntry, setEditEntry] = useState<string | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const entriesWithCurrency = collection
    .map((entry) => {
      const currency = currencies.find((c) => c.id === entry.currencyId);
      if (!currency) return null;
      const currentValue = currency.conditionValues[entry.condition as ConditionGrade] ?? 0;
      return { entry, currency, currentValue };
    })
    .filter(Boolean) as { entry: typeof collection[0]; currency: Currency; currentValue: number }[];

  const editingEntry = editEntry
    ? collection.find((e) => e.id === editEntry)
    : undefined;
  const editingCurrency = editingEntry
    ? currencies.find((c) => c.id === editingEntry.currencyId)
    : undefined;

  if (collection.length === 0) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0a0a0f" }}>
          <div className="text-center max-w-sm">
            <div
              className="size-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}
            >
              <Archive className="size-10 text-[#4a4a60]" />
            </div>
            <h2 className="text-2xl font-bold text-[#f0f0f5] mb-2">Your vault is empty</h2>
            <p className="text-[#8888a0] mb-8 leading-relaxed">
              Start adding coins and banknotes to track your collection, monitor values, and build your portfolio.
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

  return (
    <PageTransition>
      <div className="min-h-screen px-4 md:px-6 py-6" style={{ background: "#0a0a0f" }}>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#f0f0f5]">My Collection</h1>
              <p className="text-sm text-[#8888a0] mt-0.5">
                {stats.totalItems} {stats.totalItems === 1 ? "item" : "items"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #1e1e2a" }}>
                {(["grid", "list"] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className="p-2 transition-colors"
                    style={{
                      background: viewMode === mode ? "#1e1e2a" : "transparent",
                      color: viewMode === mode ? "#f0f0f5" : "#8888a0",
                    }}
                  >
                    {mode === "grid" ? <Grid3X3 className="size-3.5" /> : <List className="size-3.5" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Total Items", value: stats.totalItems.toString(), color: "#f0f0f5" },
              { label: "Est. Value", value: formatValue(stats.estimatedValue), color: "#d4af37" },
              {
                label: "Most Valuable",
                value: stats.mostValuableEntry
                  ? `${formatValue(stats.mostValuableEntry.value)}`
                  : "—",
                color: "#c084fc",
              },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="rounded-xl p-4"
                style={{ background: "#141419", border: "1px solid #1e1e2a" }}
              >
                <div className="text-xs text-[#8888a0] mb-1">{label}</div>
                <div className="text-lg font-bold tabular-nums" style={{ color }}>
                  {value}
                </div>
              </div>
            ))}
          </div>

          {/* Collection grid/list */}
          <AnimatePresence>
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                  : "space-y-2"
              }
            >
              {entriesWithCurrency.map(({ entry, currency, currentValue }) => {
                const profitLoss = entry.purchasePrice
                  ? getProfitLoss(currentValue, entry.purchasePrice)
                  : null;

                if (viewMode === "list") {
                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-4 p-3.5 rounded-xl"
                      style={{ background: "#141419", border: "1px solid #1e1e2a" }}
                    >
                      <div className="relative size-12 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "#1e1e2a" }}>
                        <CoinPlaceholder
                          denomination={currency.denomination}
                          year={currency.year}
                          material={currency.material}
                          type={currency.type}
                          size={48}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/currency/${currency.id}`} className="text-sm font-semibold text-[#f0f0f5] hover:text-[#d4af37] transition-colors truncate block">
                          {currency.title}
                        </Link>
                        <div className="text-xs text-[#8888a0]">
                          {CONDITION_SHORT_LABELS[entry.condition]} · ×{entry.quantity}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-bold tabular-nums" style={{ color: "#d4af37" }}>
                          {currentValue > 0 ? formatValue(currentValue) : "N/A"}
                        </div>
                        {profitLoss && (
                          <div className="flex items-center gap-0.5 justify-end" style={{ color: profitLoss.isProfit ? "#4ade80" : "#f87171" }}>
                            {profitLoss.isProfit ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                            <span className="text-[10px] font-medium">
                              {profitLoss.isProfit ? "+" : ""}{formatValue(profitLoss.amount)}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button
                          onClick={() => { setEditEntry(entry.id); setEditDialogOpen(true); }}
                          className="p-1.5 rounded-lg text-[#8888a0] hover:text-[#f0f0f5] transition-colors"
                          style={{ background: "#1e1e2a" }}
                        >
                          <Edit3 className="size-3.5" />
                        </button>
                        <button
                          onClick={() => { removeFromCollection(entry.id); toast.success("Removed from collection"); }}
                          className="p-1.5 rounded-lg text-[#8888a0] hover:text-red-400 transition-colors"
                          style={{ background: "#1e1e2a" }}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="rounded-xl overflow-hidden"
                    style={{ background: "#141419", border: "1px solid #1e1e2a" }}
                  >
                    <Link href={`/currency/${currency.id}`}>
                      <div className="relative h-36" style={{ background: "#0f0f14" }}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <CoinPlaceholder
                            denomination={currency.denomination}
                            year={currency.year}
                            material={currency.material}
                            type={currency.type}
                            size={100}
                          />
                        </div>
                        {entry.quantity > 1 && (
                          <div
                            className="absolute top-2 left-2 text-[10px] font-bold px-1.5 py-0.5 rounded-md"
                            style={{ background: "rgba(212,175,55,0.2)", color: "#d4af37", border: "1px solid rgba(212,175,55,0.4)" }}
                          >
                            ×{entry.quantity}
                          </div>
                        )}
                        <div className="absolute top-2 right-2">
                          <RarityBadge rarity={currency.rarity} size="sm" />
                        </div>
                      </div>
                    </Link>
                    <div className="p-3">
                      <div className="text-[11px] text-[#8888a0] mb-0.5">{currency.country}</div>
                      <Link href={`/currency/${currency.id}`} className="text-xs font-semibold text-[#f0f0f5] hover:text-[#d4af37] transition-colors line-clamp-1 block mb-2">
                        {currency.title}
                      </Link>
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                          style={{ background: "#1e1e2a", color: "#8888a0" }}
                        >
                          {CONDITION_SHORT_LABELS[entry.condition]}
                        </span>
                        <span className="text-sm font-bold tabular-nums" style={{ color: "#d4af37" }}>
                          {currentValue > 0 ? formatValue(currentValue) : "N/A"}
                        </span>
                      </div>
                      {profitLoss && (
                        <div className="flex items-center gap-1 mb-2" style={{ color: profitLoss.isProfit ? "#4ade80" : "#f87171" }}>
                          {profitLoss.isProfit ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                          <span className="text-[10px] font-medium">
                            {profitLoss.isProfit ? "+" : ""}{profitLoss.percent.toFixed(1)}%
                          </span>
                        </div>
                      )}
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => { setEditEntry(entry.id); setEditDialogOpen(true); }}
                          className="flex-1 py-1 rounded-lg text-[10px] font-medium transition-colors flex items-center justify-center gap-1"
                          style={{ background: "#1e1e2a", color: "#8888a0", border: "1px solid #2a2a38" }}
                        >
                          <Edit3 className="size-3" /> Edit
                        </button>
                        <button
                          onClick={() => { removeFromCollection(entry.id); toast.success("Removed"); }}
                          className="py-1 px-2 rounded-lg transition-colors"
                          style={{ background: "#1e1e2a", border: "1px solid #2a2a38", color: "#8888a0" }}
                        >
                          <Trash2 className="size-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </AnimatePresence>
        </div>

        {/* Edit dialog */}
        {editingEntry && editingCurrency && (
          <AddToCollectionDialog
            currency={editingCurrency}
            open={editDialogOpen}
            onOpenChange={(open) => {
              setEditDialogOpen(open);
              if (!open) setEditEntry(null);
            }}
            editEntry={editingEntry}
          />
        )}
      </div>
    </PageTransition>
  );
}
