"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Grid3X3, List, X, Globe } from "lucide-react";
import { useNumistaSearch } from "@/hooks/useNumistaSearch";
import { useCollection } from "@/hooks/useCollection";
import { SearchBar } from "@/components/search/SearchBar";
import { NumistaCard } from "@/components/numista/NumistaCard";
import { Skeleton } from "@/components/ui/skeleton";
import { PageTransition } from "@/components/layout/PageTransition";

const CATEGORY_OPTIONS = [
  { value: "", label: "All" },
  { value: "coin", label: "Coins" },
  { value: "banknote", label: "Banknotes" },
  { value: "exonumia", label: "Exonumia" },
] as const;

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [category, setCategory] = useState("");

  const { results, total, loading, error } = useNumistaSearch(query, { category, count: 30 });
  const { isInCollection } = useCollection();

  return (
    <PageTransition>
      <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
        {/* Sticky header */}
        <div className="sticky top-0 z-40 px-4 md:px-6 py-3"
          style={{ background: "rgba(10,10,15,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1e1e2a" }}>
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-2">
              <SearchBar
                defaultValue={query}
                onSearch={(q) => { setQuery(q); if (q) router.replace(`/search?q=${encodeURIComponent(q)}`, { scroll: false }); }}
                className="flex-1"
                autoFocus
              />
              <div className="flex rounded-lg overflow-hidden flex-shrink-0" style={{ border: "1px solid #1e1e2a" }}>
                {(["grid", "list"] as const).map((mode) => (
                  <button key={mode} onClick={() => setViewMode(mode)} className="p-2 transition-colors"
                    style={{ background: viewMode === mode ? "#1e1e2a" : "transparent", color: viewMode === mode ? "#f0f0f5" : "#8888a0" }}>
                    {mode === "grid" ? <Grid3X3 className="size-3.5" /> : <List className="size-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Category filter */}
            <div className="flex gap-1">
              {CATEGORY_OPTIONS.map(({ value, label }) => (
                <button key={value} onClick={() => setCategory(value)}
                  className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: category === value ? "rgba(212,175,55,0.12)" : "transparent",
                    color: category === value ? "#d4af37" : "#8888a0",
                    border: `1px solid ${category === value ? "rgba(212,175,55,0.3)" : "transparent"}`,
                  }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 py-6">
          {/* Results count */}
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-[#8888a0]">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="size-3 rounded-full border border-[#d4af37] border-t-transparent animate-spin inline-block" />
                  Searching Numista…
                </span>
              ) : !query.trim() ? (
                <span className="flex items-center gap-1.5 text-[#4a4a60]">
                  <Globe className="size-3.5" />
                  Search 700,000+ coins and banknotes
                </span>
              ) : (
                <span>
                  <span className="font-semibold text-[#f0f0f5]">{total.toLocaleString()}</span> results for &ldquo;{query}&rdquo;
                </span>
              )}
            </div>
          </div>

          {/* Empty state */}
          {!query.trim() && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="size-20 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.15)" }}>
                <Globe className="size-10" style={{ color: "#d4af37" }} />
              </div>
              <h2 className="text-xl font-bold text-[#f0f0f5] mb-2">Search the Numista Database</h2>
              <p className="text-sm text-[#8888a0] max-w-sm">
                Access over 700,000 catalogued coins and banknotes from around the world. Real photos, specifications, and historical context.
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="py-12 text-center text-sm" style={{ color: "#ef4444" }}>{error}</div>
          )}

          {/* No results */}
          {query.trim() && !loading && results.length === 0 && !error && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="size-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: "#141419" }}>
                <X className="size-6 text-[#4a4a60]" />
              </div>
              <p className="text-[#f0f0f5] font-semibold mb-1">No results found</p>
              <p className="text-sm text-[#8888a0]">Try different keywords or a broader search</p>
            </div>
          )}

          {/* Skeleton loading */}
          {loading && query.trim() && (
            <div className={viewMode === "grid" ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" : "space-y-2"}>
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="rounded-xl" style={{ height: viewMode === "grid" ? "230px" : "64px", background: "#141419" }} />
              ))}
            </div>
          )}

          {/* Results */}
          {!loading && results.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={viewMode === "grid" ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" : "space-y-2"}
            >
              <AnimatePresence>
                {results.map((item, i) => (
                  <motion.div key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.025, duration: 0.2 }}>
                    <NumistaCard
                      item={item}
                      variant={viewMode}
                      href={`/currency/${item.id}`}
                      isInCollection={isInCollection(item.id)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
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
