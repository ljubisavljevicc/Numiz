"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { NumistaTypeSummary } from "@/types/numista";
import { NumistaCard } from "@/components/numista/NumistaCard";

// Curated selection: Yugoslavia, hyperinflation, classics
const FEATURED_SEARCHES = [
  { q: "10 dinara aleksandar", category: "coin" },
  { q: "20 dinara peter II", category: "coin" },
  { q: "100 trillion dollars zimbabwe", category: "banknote" },
  { q: "morgan dollar united states", category: "coin" },
  { q: "1000000000 mark germany 1923", category: "banknote" },
  { q: "american silver eagle", category: "coin" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const card = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as any } },
};

export function FeaturedCurrencies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [items, setItems] = useState<NumistaTypeSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      FEATURED_SEARCHES.map(({ q, category }) =>
        fetch(`/api/numista/search?q=${encodeURIComponent(q)}&count=1${category ? `&category=${category}` : ""}`)
          .then((r) => r.json())
          .then((d) => d.types?.[0] ?? null)
          .catch(() => null)
      )
    ).then((results) => {
      if (!cancelled) {
        setItems(results.filter(Boolean) as NumistaTypeSummary[]);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="py-20 px-4" style={{ background: "#0a0a0f" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
          ref={ref}
        >
          <div className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
            style={{ background: "rgba(212,175,55,0.10)", border: "1px solid rgba(212,175,55,0.25)", color: "#d4af37" }}>
            From the Numista Catalog
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4" style={{ color: "#f0f0f5" }}>
            Notable pieces
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#8888a0" }}>
            A curated selection from history — hyperinflation relics, classic coins, and Balkan numismatics.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl animate-pulse" style={{ height: "220px", background: "#141419" }} />
            ))}
          </div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {items.map((item) => (
              <motion.div key={item.id} variants={card}>
                <NumistaCard item={item} variant="grid" href={`/currency/${item.id}`} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
