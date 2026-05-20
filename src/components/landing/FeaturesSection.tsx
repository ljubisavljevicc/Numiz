"use client";

import { motion, type Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Search,
  TrendingUp,
  BarChart3,
  Cpu,
  Award,
  Target,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Smart Search",
    description:
      "Instantly find any coin or banknote by country, denomination, year, or keyword. Live filtering across 2,000+ catalogued items.",
  },
  {
    icon: TrendingUp,
    title: "Portfolio Tracking",
    description:
      "Monitor your collection's total value, track individual items, and see your portfolio growth over time.",
  },
  {
    icon: BarChart3,
    title: "Market Intelligence",
    description:
      "Real-time market values by condition grade (Poor to Uncirculated), historical price charts, and trend indicators.",
  },
  {
    icon: Cpu,
    title: "AI Recognition",
    description:
      "Upload a photo of your coin and let AI identify it automatically — detecting denomination, year, country, and condition.",
    badge: "Beta",
  },
  {
    icon: Award,
    title: "Condition Grading",
    description:
      "Standard numismatic grading (P through UNC) with visual guides and value differences by grade for every item.",
  },
  {
    icon: Target,
    title: "Wishlist & Goals",
    description:
      "Build a wishlist of items you're hunting, track completion percentages, and stay within your collecting budget.",
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const container: any = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const card: any = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 px-4" style={{ background: "#0a0a0f" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
          ref={ref}
        >
          <div
            className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
            style={{
              background: "rgba(212,175,55,0.10)",
              border: "1px solid rgba(212,175,55,0.25)",
              color: "#d4af37",
            }}
          >
            Platform Features
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
            style={{ color: "#f0f0f5" }}
          >
            Everything a serious collector needs
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#8888a0" }}>
            Built by collectors, for collectors. Every feature designed to make
            your numismatic journey more rewarding.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={card}
              className="p-6 rounded-2xl group"
              style={{
                background: "#141419",
                border: "1px solid #1e1e2a",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "#d4af3730";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "#1e1e2a";
              }}
            >
              <div
                className="size-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "rgba(212,175,55,0.10)" }}
              >
                <feature.icon className="size-5" style={{ color: "#d4af37" }} />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3
                  className="text-base font-semibold"
                  style={{ color: "#f0f0f5" }}
                >
                  {feature.title}
                </h3>
                {feature.badge && (
                  <span
                    className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide"
                    style={{
                      background: "rgba(212,175,55,0.15)",
                      border: "1px solid rgba(212,175,55,0.3)",
                      color: "#d4af37",
                    }}
                  >
                    {feature.badge}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#8888a0" }}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
