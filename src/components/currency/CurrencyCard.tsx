"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { Currency } from "@/types";
import { RarityBadge } from "./RarityBadge";
import { CoinPlaceholder } from "./CoinPlaceholder";
import { TREND_CONFIG } from "@/lib/constants";
import { formatValue, getMinValue } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface CurrencyCardProps {
  currency: Currency;
  variant?: "grid" | "list";
  className?: string;
  showAddButton?: boolean;
  isInCollection?: boolean;
}

function TrendIcon({ trend }: { trend: Currency["marketTrend"] }) {
  if (trend === "rising") return <TrendingUp className="size-3" style={{ color: "#22c55e" }} />;
  if (trend === "falling") return <TrendingDown className="size-3" style={{ color: "#ef4444" }} />;
  return <Minus className="size-3" style={{ color: "#8888a0" }} />;
}

export function CurrencyCard({
  currency,
  variant = "grid",
  className,
  isInCollection,
}: CurrencyCardProps) {
  const [imgError, setImgError] = useState(false);
  const minValue = getMinValue(currency.conditionValues);
  const trendConfig = TREND_CONFIG[currency.marketTrend];

  if (variant === "list") {
    return (
      <motion.div
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link href={`/currency/${currency.id}`}>
          <div
            className={cn(
              "flex items-center gap-4 p-3.5 rounded-xl cursor-pointer transition-colors group",
              className
            )}
            style={{
              background: "#141419",
              border: "1px solid #1e1e2a",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#d4af3740";
              (e.currentTarget as HTMLDivElement).style.background = "#1a1a22";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#1e1e2a";
              (e.currentTarget as HTMLDivElement).style.background = "#141419";
            }}
          >
            <div className="relative size-14 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "#1e1e2a" }}>
              {!imgError ? (
                <Image
                  src={currency.image}
                  alt={currency.title}
                  fill
                  className="object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <CoinPlaceholder
                  denomination={currency.denomination}
                  year={currency.year}
                  material={currency.material}
                  type={currency.type}
                  size={56}
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-semibold text-[#f0f0f5] truncate">{currency.title}</span>
                {isInCollection && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: "#d4af3718", color: "#d4af37", border: "1px solid #d4af3730" }}>
                    Owned
                  </span>
                )}
              </div>
              <div className="text-xs text-[#8888a0]">{currency.country} · {currency.year}</div>
            </div>
            <div className="text-right flex-shrink-0">
              <RarityBadge rarity={currency.rarity} size="sm" />
              <div className="text-sm font-semibold mt-1 tabular-nums" style={{ color: "#d4af37" }}>
                {minValue > 0 ? `From ${formatValue(minValue)}` : "N/A"}
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className={cn("rounded-xl overflow-hidden cursor-pointer group", className)}
      style={{
        background: "#141419",
        border: "1px solid #1e1e2a",
        transition: "border-color 0.2s, background 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "#d4af3745";
        el.style.background = "#1a1a22";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "#1e1e2a";
        el.style.background = "#141419";
      }}
    >
      <Link href={`/currency/${currency.id}`} className="block">
        {/* Image area */}
        <div
          className="relative w-full aspect-square flex items-center justify-center overflow-hidden"
          style={{ background: "#0f0f14", height: "180px" }}
        >
          {!imgError ? (
            <Image
              src={currency.image}
              alt={currency.title}
              fill
              className="object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <CoinPlaceholder
              denomination={currency.denomination}
              year={currency.year}
              material={currency.material}
              type={currency.type}
              size={currency.type === "banknote" ? 140 : 120}
            />
          )}

          {/* Trend badge — top left */}
          <div
            className="absolute top-2 left-2 flex items-center gap-1 px-1.5 py-0.5 rounded-md"
            style={{ background: "rgba(10,10,15,0.85)", border: "1px solid #1e1e2a" }}
          >
            <TrendIcon trend={currency.marketTrend} />
            <span className="text-[9px] font-medium" style={{ color: trendConfig.color }}>
              {trendConfig.label}
            </span>
          </div>

          {/* Rarity badge — top right */}
          <div className="absolute top-2 right-2">
            <RarityBadge rarity={currency.rarity} size="sm" />
          </div>

          {/* In collection indicator */}
          {isInCollection && (
            <div
              className="absolute bottom-2 right-2 text-[9px] font-semibold px-1.5 py-0.5 rounded-md"
              style={{
                background: "rgba(212,175,55,0.15)",
                border: "1px solid rgba(212,175,55,0.3)",
                color: "#d4af37",
              }}
            >
              ✓ Owned
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3.5">
          <div className="text-[11px] text-[#8888a0] mb-1 flex items-center gap-1">
            <span>{currency.country}</span>
            <span>·</span>
            <span>{currency.year}</span>
          </div>
          <h3 className="text-sm font-semibold text-[#f0f0f5] leading-snug mb-2 line-clamp-2">
            {currency.title}
          </h3>

          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] text-[#8888a0] capitalize">
              {currency.denomination}
            </span>
            <span
              className="text-sm font-bold tabular-nums"
              style={{ color: "#d4af37" }}
            >
              {minValue > 0 ? `From ${formatValue(minValue)}` : "N/A"}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {currency.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[9px] px-1.5 py-0.5 rounded-md font-medium capitalize"
                style={{
                  background: "#1e1e2a",
                  color: "#8888a0",
                  border: "1px solid #2a2a38",
                }}
              >
                {tag.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
