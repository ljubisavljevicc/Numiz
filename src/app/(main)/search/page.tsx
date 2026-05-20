"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { SlidersHorizontal, Grid3X3, List, X } from "lucide-react";
import currenciesData from "@/data/currencies.json";
import type { Currency, SearchFilters } from "@/types";
import { useSearch } from "@/hooks/useSearch";
import { useDebounce } from "@/hooks/useDebounce";
import { useCollection } from "@/hooks/useCollection";
import { SearchBar } from "@/components/search/SearchBar";
import { FilterPanel } from "@/components/search/FilterPanel";
import { CurrencyCard } from "@/components/currency/CurrencyCard";
import { Skeleton } from "@/components/ui/skeleton";
import { PageTransition } from "@/components/layout/PageTransition";

const currencies = currenciesData as Currency[];

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "value-high", label: "Value: High → Low" },
  { value: "value-low", label: "Value: Low → High" },
  { value: "year-desc", label: "Newest First" },
  { value: "year-asc", label: "Oldest First" },
  { value: "rarity", label: "Rarest First" },
] as const;

const allCountries = [...new Set(currencies.map((c) => c.country))].sort();

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: searchParams.get("q") ?? "",
    type: "all",
    rarity: "all",
    country: "all",
    trend: "all",
    sort: "relevance",
  });

  const debouncedQuery = useDebounce(query, 280);
  const { isInCollection } = useCollection();

  useEffect(() => {
    setFilters((prev) => ({ ...prev, query: debouncedQuery }));
  }, [debouncedQuery]);

  // Show brief loading flash when query changes
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 150);
    return () => clearTimeout(t);
  }, [debouncedQuery]);

  const handleFilterChange = useCallback((updates: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  const results = useSearch(currencies, filters);

  const activeFilterCount = [
    filters.type !== "all" && filters.type,
    filters.rarity !== "all" && filters.rarity,
    filters.country !== "all" && filters.country,
    filters.trend !== "all" && filters.trend,
    filters.yearMin,
    filters.yearMax,
  ].filter(Boolean).length;

  return (
    <PageTransition>
      <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
        {/* Search header */}
        <div
          className="sticky top-0 z-40 px-4 md:px-6 py-3"
          style={{
            background: "rgba(10,10,15,0.92)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid #1e1e2a",
          }}
        >
          <div className="max-w-5xl mx-auto flex items-center gap-3">
            <SearchBar
              defaultValue={query}
              onSearch={(q) => setQuery(q)}
              className="flex-1"
              autoFocus
            />
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors flex-shrink-0 relative"
              style={{
                background: showFilters ? "rgba(212,175,55,0.12)" : "#141419",
                border: `1px solid ${showFilters ? "rgba(212,175,55,0.4)" : "#1e1e2a"}`,
                color: showFilters ? "#d4af37" : "#8888a0",
              }}
            >
              <SlidersHorizontal className="size-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilterCount > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 size-4 rounded-full text-[9px] font-bold flex items-center justify-center"
                  style={{ background: "#d4af37", color: "#0a0a0f" }}
                >
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 py-6">
          <div className="flex gap-6">
            {/* Filter panel - mobile: top, desktop: side */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="hidden lg:block flex-shrink-0"
                >
                  <div className="sticky top-24">
                    <FilterPanel
                      filters={filters}
                      onChange={handleFilterChange}
                      countries={allCountries}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden w-full"
                >
                  <FilterPanel
                    filters={filters}
                    onChange={handleFilterChange}
                    countries={allCountries}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results */}
            <div className="flex-1 min-w-0">
              {/* Results header */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-[#8888a0]">
                  {loading ? (
                    <span>Searching...</span>
                  ) : (
                    <span>
                      <span className="font-semibold text-[#f0f0f5]">{results.length}</span>{" "}
                      {results.length === 1 ? "result" : "results"}
                      {filters.query && (
                        <span className="ml-1">for "{filters.query}"</span>
                      )}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={filters.sort ?? "relevance"}
                    onChange={(e) => handleFilterChange({ sort: e.target.value as SearchFilters["sort"] })}
                    className="text-xs px-2.5 py-1.5 rounded-lg outline-none cursor-pointer"
                    style={{
                      background: "#141419",
                      border: "1px solid #1e1e2a",
                      color: "#8888a0",
                    }}
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #1e1e2a" }}>
                    {(["grid", "list"] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setViewMode(mode)}
                        className="p-1.5 transition-colors"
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

              {/* Results grid */}
              {loading ? (
                <div className={viewMode === "grid"
                  ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                  : "space-y-2"
                }>
                  {Array.from({ length: 8 }).map((_, i) => (
                    <Skeleton
                      key={i}
                      className="rounded-xl"
                      style={{
                        height: viewMode === "grid" ? "260px" : "64px",
                        background: "#141419",
                      }}
                    />
                  ))}
                </div>
              ) : results.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div
                    className="size-16 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: "#141419" }}
                  >
                    <X className="size-7 text-[#4a4a60]" />
                  </div>
                  <p className="text-[#f0f0f5] font-semibold mb-1">No results found</p>
                  <p className="text-sm text-[#8888a0] mb-4">
                    Try adjusting your search or filters
                  </p>
                  <button
                    onClick={() => {
                      setQuery("");
                      setFilters({ query: "", type: "all", rarity: "all", country: "all", trend: "all", sort: "relevance" });
                    }}
                    className="text-xs font-medium px-4 py-2 rounded-lg transition-colors"
                    style={{ background: "#141419", border: "1px solid #1e1e2a", color: "#8888a0" }}
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <LayoutGroup>
                  <motion.div
                    layout
                    className={
                      viewMode === "grid"
                        ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                        : "space-y-2"
                    }
                  >
                    <AnimatePresence>
                      {results.map((currency) => (
                        <motion.div
                          key={currency.id}
                          layout
                          initial={{ opacity: 0, scale: 0.97 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                        >
                          <CurrencyCard
                            currency={currency}
                            variant={viewMode}
                            isInCollection={isInCollection(currency.id)}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </LayoutGroup>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}
