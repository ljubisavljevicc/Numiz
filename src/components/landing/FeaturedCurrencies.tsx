"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CurrencyCard } from "@/components/currency/CurrencyCard";
import currenciesData from "@/data/currencies.json";
import type { Currency } from "@/types";

const currencies = currenciesData as Currency[];

const FEATURED_IDS = [
  "yugoslavia-500-dinara-1941",
  "morgan-dollar-1921",
  "germany-100-trillion-mark-1924",
  "yugoslavia-500-billion-1993",
  "double-eagle-1924",
  "kingdom-shs-100-dinara-1929",
];

const featured = FEATURED_IDS.map((id) => currencies.find((c) => c.id === id)).filter(Boolean) as Currency[];

export function FeaturedCurrencies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-16 px-4" style={{ background: "#0a0a0f" }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="flex items-end justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-widest mb-2"
              style={{ color: "#d4af37" }}
            >
              Featured
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold"
              style={{ color: "#f0f0f5" }}
            >
              Notable Pieces
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Link
              href="/search"
              className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-[#f0f0f5]"
              style={{ color: "#8888a0" }}
            >
              View all
              <ArrowRight className="size-3.5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {featured.map((currency, i) => (
            <motion.div
              key={currency.id}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <CurrencyCard currency={currency} variant="grid" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
