"use client";

import { useState, use } from "react";
import { notFound, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Plus,
  Share2,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import currenciesData from "@/data/currencies.json";
import type { Currency, ConditionGrade } from "@/types";
import { CONDITION_GRADES, TREND_CONFIG, RARITY_CONFIG } from "@/lib/constants";
import { formatValue, formatMintage } from "@/lib/formatters";
import { RarityBadge } from "@/components/currency/RarityBadge";
import { CoinPlaceholder } from "@/components/currency/CoinPlaceholder";
import { ValueChart } from "@/components/currency/ValueChart";
import { ConditionSelector } from "@/components/currency/ConditionSelector";
import { MarketTable } from "@/components/currency/MarketTable";
import { CurrencyCard } from "@/components/currency/CurrencyCard";
import { AddToCollectionDialog } from "@/components/collection/AddToCollectionDialog";
import { useCollection } from "@/hooks/useCollection";
import { useWishlist } from "@/hooks/useWishlist";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageTransition } from "@/components/layout/PageTransition";

const currencies = currenciesData as Currency[];

function getDefaultCondition(currency: Currency): ConditionGrade {
  const preferred: ConditionGrade[] = ["VF", "XF", "UNC", "F", "VG", "G", "P"];
  return (
    preferred.find((g) => currency.conditionValues[g] !== undefined) ??
    (CONDITION_GRADES.find((g) => currency.conditionValues[g] !== undefined) as ConditionGrade)
  );
}

export default function CurrencyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const currency = currencies.find((c) => c.id === id);

  if (!currency) notFound();

  const [imgError, setImgError] = useState(false);
  const [selectedCondition, setSelectedCondition] = useState<ConditionGrade>(
    getDefaultCondition(currency)
  );
  const [dialogOpen, setDialogOpen] = useState(false);

  const { isInCollection, removeFromCollection, getEntry } = useCollection();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const inCollection = isInCollection(currency.id);
  const collectionEntry = getEntry(currency.id);
  const inWishlist = isInWishlist(currency.id);

  const currentValue = currency.conditionValues[selectedCondition];
  const trendConfig = TREND_CONFIG[currency.marketTrend];

  const relatedCurrencies = currencies
    .filter((c) => c.country === currency.country && c.id !== currency.id)
    .slice(0, 4);

  const handleWishlistToggle = () => {
    if (inWishlist) {
      const entry = isInWishlist(currency.id);
      removeFromWishlist(currency.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist({
        currencyId: currency.id,
        targetCondition: selectedCondition,
        priority: "medium",
      });
      toast.success("Added to wishlist");
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
        {/* Hero image area */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            height: "280px",
            background: "linear-gradient(180deg, #0f0f14 0%, #0a0a0f 100%)",
          }}
        >
          {/* Background blur effect */}
          {!imgError && (
            <div className="absolute inset-0 opacity-10">
              <Image
                src={currency.image}
                alt=""
                fill
                className="object-cover blur-xl scale-110"
                onError={() => setImgError(true)}
              />
            </div>
          )}

          {/* Back button */}
          <div className="absolute top-4 left-4 z-10">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-xl transition-colors"
              style={{
                background: "rgba(10,10,15,0.8)",
                border: "1px solid #1e1e2a",
                color: "#8888a0",
              }}
            >
              <ArrowLeft className="size-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
          </div>

          {/* Centered coin image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
              style={{
                filter: "drop-shadow(0 8px 32px rgba(0,0,0,0.6))",
              }}
            >
              {!imgError ? (
                <div className="relative size-44 rounded-full overflow-hidden">
                  <Image
                    src={currency.image}
                    alt={currency.title}
                    fill
                    className="object-cover"
                    onError={() => setImgError(true)}
                  />
                </div>
              ) : (
                <CoinPlaceholder
                  denomination={currency.denomination}
                  year={currency.year}
                  material={currency.material}
                  type={currency.type}
                  size={176}
                />
              )}
            </motion.div>
          </div>

          {/* Bottom gradient */}
          <div
            className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
            style={{
              background: "linear-gradient(to bottom, transparent, #0a0a0f)",
            }}
          />
        </div>

        {/* Main content */}
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-[#8888a0] mb-4">
            <Link href="/" className="hover:text-[#f0f0f5] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/search" className="hover:text-[#f0f0f5] transition-colors">Catalog</Link>
            <span>/</span>
            <Link
              href={`/search?q=${encodeURIComponent(currency.country)}`}
              className="hover:text-[#f0f0f5] transition-colors"
            >
              {currency.country}
            </Link>
            <span>/</span>
            <span className="text-[#f0f0f5] truncate">{currency.title}</span>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Left column: info tabs */}
            <div className="lg:col-span-3 space-y-4">
              {/* Title section */}
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <RarityBadge rarity={currency.rarity} size="md" />
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium capitalize"
                    style={{ background: "#1e1e2a", color: "#8888a0", border: "1px solid #2a2a38" }}
                  >
                    {currency.type}
                  </span>
                  <div className="flex items-center gap-1">
                    {currency.marketTrend === "rising" ? (
                      <TrendingUp className="size-3.5" style={{ color: trendConfig.color }} />
                    ) : currency.marketTrend === "falling" ? (
                      <TrendingDown className="size-3.5" style={{ color: trendConfig.color }} />
                    ) : (
                      <Minus className="size-3.5" style={{ color: trendConfig.color }} />
                    )}
                    <span className="text-xs font-medium" style={{ color: trendConfig.color }}>
                      {trendConfig.label}
                    </span>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-[#f0f0f5] mb-1">
                  {currency.title}
                </h1>
                <p className="text-[#8888a0]">
                  {currency.country} · {currency.year}
                  {currency.denomination && ` · ${currency.denomination}`}
                </p>
              </div>

              {/* Tabs */}
              <Tabs defaultValue="overview">
                <TabsList
                  className="w-full"
                  style={{ background: "#141419", border: "1px solid #1e1e2a" }}
                >
                  <TabsTrigger value="overview" className="flex-1 text-xs">Overview</TabsTrigger>
                  <TabsTrigger value="market" className="flex-1 text-xs">Market Value</TabsTrigger>
                  <TabsTrigger value="listings" className="flex-1 text-xs">Listings</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  <div
                    className="rounded-xl p-4 text-sm leading-relaxed"
                    style={{ background: "#141419", border: "1px solid #1e1e2a", color: "#c0c0d0" }}
                  >
                    {currency.description}
                  </div>

                  {/* Physical details */}
                  {(currency.diameter || currency.weight || currency.material || currency.mintage) && (
                    <div
                      className="rounded-xl p-4"
                      style={{ background: "#141419", border: "1px solid #1e1e2a" }}
                    >
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-3">
                        Specifications
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {currency.material && (
                          <div>
                            <div className="text-xs text-[#8888a0]">Material</div>
                            <div className="text-sm font-medium text-[#f0f0f5]">{currency.material}</div>
                          </div>
                        )}
                        {currency.diameter && (
                          <div>
                            <div className="text-xs text-[#8888a0]">Diameter</div>
                            <div className="text-sm font-medium text-[#f0f0f5]">{currency.diameter} mm</div>
                          </div>
                        )}
                        {currency.weight && (
                          <div>
                            <div className="text-xs text-[#8888a0]">Weight</div>
                            <div className="text-sm font-medium text-[#f0f0f5]">{currency.weight} g</div>
                          </div>
                        )}
                        {currency.mintage !== undefined && (
                          <div>
                            <div className="text-xs text-[#8888a0]">Mintage</div>
                            <div className="text-sm font-medium text-[#f0f0f5]">{formatMintage(currency.mintage)}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Obverse / Reverse */}
                  {(currency.obverse || currency.reverse) && (
                    <div
                      className="rounded-xl p-4 space-y-3"
                      style={{ background: "#141419", border: "1px solid #1e1e2a" }}
                    >
                      {currency.obverse && (
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-1">Obverse</div>
                          <p className="text-sm text-[#c0c0d0]">{currency.obverse}</p>
                        </div>
                      )}
                      {currency.obverse && currency.reverse && (
                        <div className="h-px" style={{ background: "#1e1e2a" }} />
                      )}
                      {currency.reverse && (
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-1">Reverse</div>
                          <p className="text-sm text-[#c0c0d0]">{currency.reverse}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {currency.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/search?q=${encodeURIComponent(tag)}`}
                        className="text-xs px-2.5 py-1 rounded-full capitalize transition-colors hover:text-[#d4af37] hover:border-[#d4af3760]"
                        style={{
                          background: "#1a1a22",
                          border: "1px solid #2a2a38",
                          color: "#8888a0",
                        }}
                      >
                        {tag.replace(/-/g, " ")}
                      </Link>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="market" className="space-y-4 mt-4">
                  <ValueChart currency={currency} />

                  {/* Value table */}
                  <div
                    className="rounded-xl overflow-hidden"
                    style={{ border: "1px solid #1e1e2a" }}
                  >
                    <div
                      className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#8888a0]"
                      style={{ background: "#141419", borderBottom: "1px solid #1e1e2a" }}
                    >
                      Values by Condition
                    </div>
                    <div style={{ background: "#0f0f14" }}>
                      {CONDITION_GRADES.filter(
                        (g) => currency.conditionValues[g] !== undefined
                      ).map((grade, i) => (
                        <div
                          key={grade}
                          className="flex items-center justify-between px-4 py-2.5"
                          style={{
                            borderBottom: i < CONDITION_GRADES.length - 1 ? "1px solid #1a1a22" : undefined,
                            background: selectedCondition === grade ? "rgba(212,175,55,0.06)" : undefined,
                          }}
                        >
                          <span className="text-xs font-medium text-[#8888a0]">
                            {grade} — {["Poor", "Good", "Very Good", "Fine", "Very Fine", "Extremely Fine", "Uncirculated"][CONDITION_GRADES.indexOf(grade)]}
                          </span>
                          <span className="text-sm font-bold tabular-nums" style={{ color: selectedCondition === grade ? "#d4af37" : "#f0f0f5" }}>
                            {formatValue(currency.conditionValues[grade] as number)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="listings" className="mt-4">
                  <MarketTable listings={currency.mockListings} />
                </TabsContent>
              </Tabs>
            </div>

            {/* Right column: action card */}
            <div className="lg:col-span-2 space-y-4">
              {/* Price action card */}
              <div
                className="rounded-2xl p-5 sticky top-20"
                style={{ background: "#141419", border: "1px solid #1e1e2a" }}
              >
                <ConditionSelector
                  currency={currency}
                  selected={selectedCondition}
                  onChange={setSelectedCondition}
                />

                <div className="h-px my-4" style={{ background: "#1e1e2a" }} />

                {/* Current value display */}
                <div className="mb-4">
                  <div className="text-xs text-[#8888a0] mb-1">Market Value</div>
                  <div className="flex items-end gap-2">
                    <span
                      className="text-3xl font-bold tabular-nums"
                      style={{ color: "#d4af37" }}
                    >
                      {currentValue ? formatValue(currentValue) : "N/A"}
                    </span>
                    <div className="flex items-center gap-1 mb-1">
                      {currency.marketTrend === "rising" ? (
                        <TrendingUp className="size-3.5" style={{ color: "#22c55e" }} />
                      ) : currency.marketTrend === "falling" ? (
                        <TrendingDown className="size-3.5" style={{ color: "#ef4444" }} />
                      ) : (
                        <Minus className="size-3.5" style={{ color: "#8888a0" }} />
                      )}
                      <span className="text-xs font-medium" style={{ color: trendConfig.color }}>
                        {trendConfig.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="space-y-2">
                  {inCollection ? (
                    <div
                      className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                      style={{
                        background: "rgba(34,197,94,0.12)",
                        border: "1px solid rgba(34,197,94,0.3)",
                        color: "#4ade80",
                      }}
                    >
                      <CheckCircle2 className="size-4" />
                      In Your Collection
                    </div>
                  ) : (
                    <button
                      onClick={() => setDialogOpen(true)}
                      className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                      style={{
                        background: "#d4af37",
                        color: "#0a0a0f",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "#e8c84a";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "#d4af37";
                      }}
                    >
                      <Plus className="size-4" />
                      Add to Collection
                    </button>
                  )}

                  <button
                    onClick={handleWishlistToggle}
                    className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                    style={{
                      background: "transparent",
                      border: `1px solid ${inWishlist ? "rgba(239,68,68,0.4)" : "#1e1e2a"}`,
                      color: inWishlist ? "#f87171" : "#8888a0",
                    }}
                  >
                    <Heart className={`size-4 ${inWishlist ? "fill-current" : ""}`} />
                    {inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                  </button>

                  <button
                    className="w-full py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors text-[#8888a0] hover:text-[#f0f0f5]"
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      toast.success("Link copied to clipboard");
                    }}
                  >
                    <Share2 className="size-3.5" />
                    Share
                  </button>
                </div>

                {/* Quick stats */}
                <div
                  className="mt-4 pt-4 grid grid-cols-2 gap-3"
                  style={{ borderTop: "1px solid #1e1e2a" }}
                >
                  <div>
                    <div className="text-[10px] text-[#8888a0] mb-0.5">Mintage</div>
                    <div className="text-xs font-semibold text-[#f0f0f5]">
                      {formatMintage(currency.mintage)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#8888a0] mb-0.5">Series</div>
                    <div className="text-xs font-semibold text-[#f0f0f5] leading-tight">
                      {currency.series ?? "—"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related currencies */}
          {relatedCurrencies.length > 0 && (
            <div className="mt-10">
              <h2 className="text-lg font-semibold text-[#f0f0f5] mb-4">
                More from {currency.country}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {relatedCurrencies.map((c) => (
                  <CurrencyCard key={c.id} currency={c} variant="grid" />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Add to Collection Dialog */}
        <AddToCollectionDialog
          currency={currency}
          defaultCondition={selectedCondition}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
        />
      </div>
    </PageTransition>
  );
}
