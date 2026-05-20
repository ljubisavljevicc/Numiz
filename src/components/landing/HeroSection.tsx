"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { SearchBar } from "@/components/search/SearchBar";

const QUICK_SEARCHES = [
  "Morgan Dollar",
  "Yugoslav Dinar",
  "Hyperinflation",
  "Silver Coin",
  "Kingdom of Serbia",
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as any } },
};

export function HeroSection() {
  const router = useRouter();

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 90% 60% at 50% -5%, rgba(212,175,55,0.10) 0%, transparent 70%), #0a0a0f",
      }}
    >
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.8) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-3xl mx-auto text-center w-full"
      >
        {/* Announcement pill */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <Link href="/search">
            <span
              className="inline-flex items-center gap-2 text-xs font-medium px-4 py-1.5 rounded-full cursor-pointer hover:opacity-80 transition-opacity"
              style={{
                background: "rgba(212,175,55,0.10)",
                border: "1px solid rgba(212,175,55,0.30)",
                color: "#d4af37",
              }}
            >
              <span>✨</span>
              <span>AI Coin Recognition Coming Soon</span>
              <span className="text-[#d4af3780]">→</span>
            </span>
          </Link>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-5"
          style={{ color: "#f0f0f5" }}
        >
          Your Digital Vault
          <br />
          for{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #d4af37 0%, #f5d76e 50%, #d4af37 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Rare Currency
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={item}
          className="text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl mx-auto"
          style={{ color: "#8888a0" }}
        >
          Track, value, and organize your coin and banknote collection.
          Discover market trends, identify rarities, and build your perfect portfolio.
        </motion.p>

        {/* Search bar */}
        <motion.div variants={item} className="mb-4">
          <SearchBar
            size="hero"
            onSearch={handleSearch}
            className="max-w-2xl mx-auto"
          />
        </motion.div>

        {/* Quick searches */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <span className="text-xs text-[#4a4a60]">Try:</span>
          {QUICK_SEARCHES.map((q) => (
            <button
              key={q}
              onClick={() => router.push(`/search?q=${encodeURIComponent(q)}`)}
              className="text-xs px-3 py-1 rounded-full transition-colors hover:text-[#f0f0f5]"
              style={{
                background: "#141419",
                border: "1px solid #1e1e2a",
                color: "#8888a0",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#d4af3760";
                (e.currentTarget as HTMLButtonElement).style.color = "#d4af37";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#1e1e2a";
                (e.currentTarget as HTMLButtonElement).style.color = "#8888a0";
              }}
            >
              {q}
            </button>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#8888a0]"
        >
          {[
            { label: "Coins & Banknotes", value: "2,400+" },
            { label: "Countries", value: "180+" },
            { label: "Market Insights", value: "Live" },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="font-semibold text-[#f0f0f5]">{value}</span>
              <span>{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0a0a0f)",
        }}
      />
    </section>
  );
}
