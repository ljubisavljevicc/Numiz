"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Archive, Plus, Coins, FileText, X, Edit2, DollarSign } from "lucide-react";
import { toast } from "sonner";
import type { ConditionGrade } from "@/types";
import { useCollection } from "@/hooks/useCollection";
import { CONDITION_SHORT_LABELS } from "@/lib/constants";
import { formatValue, formatDate } from "@/lib/formatters";
import { PageTransition } from "@/components/layout/PageTransition";

function CollectionItemCard({ entry, onRemove, variant }: {
  entry: ReturnType<typeof useCollection>["collection"][0];
  onRemove: () => void;
  variant: "grid" | "list";
}) {
  const { snapshot } = entry;
  const isBanknote = snapshot.category === "banknote";

  if (variant === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex items-center gap-4 p-3.5 rounded-xl"
        style={{ background: "#141419", border: "1px solid #1e1e2a" }}
      >
        <div className="relative size-14 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "#1e1e2a" }}>
          {snapshot.thumbnail
            ? <Image src={snapshot.thumbnail} alt={snapshot.title} fill className="object-contain p-1" />
            : <div className="w-full h-full flex items-center justify-center">
                {isBanknote ? <FileText className="size-5 text-[#4a4a60]" /> : <Coins className="size-5 text-[#4a4a60]" />}
              </div>
          }
        </div>
        <div className="flex-1 min-w-0">
          <Link href={`/currency/${entry.numistaId}`} className="text-sm font-semibold text-[#f0f0f5] hover:text-[#d4af37] transition-colors block truncate">
            {snapshot.title}
          </Link>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            <span className="text-xs text-[#8888a0]">{snapshot.issuer}</span>
            {snapshot.yearRange && <span className="text-xs text-[#4a4a60]">· {snapshot.yearRange}</span>}
            <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "#1e1e2a", color: "#8888a0" }}>
              {CONDITION_SHORT_LABELS[entry.condition as ConditionGrade]}
            </span>
            {entry.quantity > 1 && <span className="text-[10px] text-[#4a4a60]">× {entry.quantity}</span>}
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          {entry.purchasePrice && (
            <div className="text-sm font-bold tabular-nums" style={{ color: "#d4af37" }}>{formatValue(entry.purchasePrice)}</div>
          )}
          {entry.purchaseDate && <div className="text-[10px] text-[#4a4a60]">{formatDate(entry.purchaseDate)}</div>}
        </div>
        <button onClick={onRemove} className="p-1.5 rounded-lg text-[#8888a0] hover:text-red-400 transition-colors flex-shrink-0" style={{ background: "#1e1e2a" }}>
          <X className="size-3.5" />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="rounded-xl overflow-hidden"
      style={{ background: "#141419", border: "1px solid #1e1e2a" }}
    >
      <Link href={`/currency/${entry.numistaId}`}>
        <div className="relative w-full flex items-center justify-center overflow-hidden p-3" style={{ height: "140px", background: "#0f0f14" }}>
          {snapshot.thumbnail
            ? <div className="relative w-full h-full"><Image src={snapshot.thumbnail} alt={snapshot.title} fill className="object-contain" /></div>
            : <div className="flex items-center justify-center w-full h-full">
                {isBanknote ? <FileText className="size-10 text-[#2a2a38]" /> : <Coins className="size-10 text-[#2a2a38]" />}
              </div>
          }
          <div className="absolute top-2 left-2">
            <span className="text-[9px] px-1.5 py-0.5 rounded-md font-medium"
              style={{ background: "rgba(10,10,15,0.9)", border: "1px solid rgba(212,175,55,0.3)", color: "#d4af37" }}>
              {entry.condition}
            </span>
          </div>
        </div>
      </Link>
      <div className="p-3">
        <Link href={`/currency/${entry.numistaId}`}>
          <div className="text-[11px] text-[#8888a0] mb-0.5">{snapshot.issuer}{snapshot.yearRange && ` · ${snapshot.yearRange}`}</div>
          <h3 className="text-sm font-semibold text-[#f0f0f5] leading-snug line-clamp-2 mb-2 hover:text-[#d4af37] transition-colors">{snapshot.title}</h3>
        </Link>
        <div className="flex items-center justify-between">
          {entry.purchasePrice
            ? <span className="text-sm font-bold tabular-nums" style={{ color: "#d4af37" }}>{formatValue(entry.purchasePrice)}</span>
            : <span className="text-xs text-[#4a4a60]">No price</span>
          }
          <button onClick={onRemove} className="p-1 rounded-lg text-[#8888a0] hover:text-red-400 transition-colors">
            <X className="size-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function CollectionPage() {
  const { collection, stats, removeFromCollection } = useCollection();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted || collection.length === 0) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0a0a0f" }}>
          <div className="text-center max-w-sm">
            <div className="size-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
              <Archive className="size-10 text-[#4a4a60]" />
            </div>
            <h2 className="text-2xl font-bold text-[#f0f0f5] mb-2">Your vault is empty</h2>
            <p className="text-[#8888a0] mb-8 leading-relaxed">
              Search the Numista catalog and add coins or banknotes to start building your collection.
            </p>
            <Link href="/search"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
              style={{ background: "#d4af37", color: "#0a0a0f" }}>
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
              <h1 className="text-2xl font-bold text-[#f0f0f5]">Collection</h1>
              <p className="text-sm text-[#8888a0] mt-0.5">
                {stats.totalItems} {stats.totalItems === 1 ? "item" : "items"} · {stats.totalQuantity} total pieces
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #1e1e2a" }}>
                {(["grid", "list"] as const).map((mode) => (
                  <button key={mode} onClick={() => setViewMode(mode)} className="p-2 transition-colors"
                    style={{ background: viewMode === mode ? "#1e1e2a" : "transparent", color: viewMode === mode ? "#f0f0f5" : "#8888a0" }}>
                    {mode === "grid"
                      ? <svg className="size-3.5" fill="none" viewBox="0 0 16 16"><rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor"/><rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor"/><rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/></svg>
                      : <svg className="size-3.5" fill="none" viewBox="0 0 16 16"><rect x="1" y="3" width="14" height="2" rx="1" fill="currentColor"/><rect x="1" y="7" width="14" height="2" rx="1" fill="currentColor"/><rect x="1" y="11" width="14" height="2" rx="1" fill="currentColor"/></svg>
                    }
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Unique items", value: stats.totalItems },
              { label: "Coins", value: stats.categoryBreakdown.coin },
              { label: "Banknotes", value: stats.categoryBreakdown.banknote },
              { label: "Countries", value: Object.keys(stats.countryBreakdown).length },
            ].map(({ label, value }) => (
              <div key={label} className="p-3 rounded-xl text-center" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                <div className="text-xl font-bold text-[#f0f0f5]">{value}</div>
                <div className="text-[10px] text-[#8888a0] mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {/* Acquisition cost */}
          {stats.acquisitionCost > 0 && (
            <div className="flex items-center gap-3 p-4 rounded-xl mb-5"
              style={{ background: "linear-gradient(135deg, #1a1400 0%, #141419 100%)", border: "1px solid rgba(212,175,55,0.2)" }}>
              <DollarSign className="size-5 flex-shrink-0" style={{ color: "#d4af37" }} />
              <div>
                <div className="text-xs text-[#8888a0]">Total acquisition cost</div>
                <div className="text-xl font-bold tabular-nums" style={{ color: "#d4af37" }}>
                  {formatValue(stats.acquisitionCost)}
                </div>
              </div>
            </div>
          )}

          {/* Items */}
          <AnimatePresence mode="popLayout">
            <div className={viewMode === "grid" ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" : "space-y-2"}>
              {collection.map((entry) => (
                <CollectionItemCard
                  key={entry.id}
                  entry={entry}
                  variant={viewMode}
                  onRemove={() => {
                    removeFromCollection(entry.id);
                    toast.success("Removed from collection");
                  }}
                />
              ))}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
