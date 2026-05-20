"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Archive } from "lucide-react";

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="py-24 px-4"
      style={{ background: "#0d0d12", borderTop: "1px solid #1e1e2a" }}
    >
      <div className="max-w-3xl mx-auto text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div
            className="size-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.25)" }}
          >
            <Archive className="size-8 text-[#d4af37]" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
            style={{ color: "#f0f0f5" }}
          >
            Start Your Collection Today
          </h2>
          <p
            className="text-lg leading-relaxed mb-8 max-w-xl mx-auto"
            style={{ color: "#8888a0" }}
          >
            Join thousands of collectors who use Numiz to catalog, value, and
            grow their collections. Free to use, no account required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/collection"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold transition-all hover:shadow-lg"
              style={{
                background: "#d4af37",
                color: "#0a0a0f",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#e8c84a";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#d4af37";
              }}
            >
              Open My Vault
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/search"
              className="px-7 py-3.5 rounded-xl text-base font-semibold transition-colors"
              style={{
                background: "transparent",
                border: "1px solid #1e1e2a",
                color: "#f0f0f5",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "#d4af3760";
                (e.currentTarget as HTMLAnchorElement).style.color = "#d4af37";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "#1e1e2a";
                (e.currentTarget as HTMLAnchorElement).style.color = "#f0f0f5";
              }}
            >
              Browse Catalog
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
