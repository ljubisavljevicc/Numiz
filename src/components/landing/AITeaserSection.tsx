"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Cpu, CheckCircle2, Loader2 } from "lucide-react";

type Stage = "idle" | "scanning" | "result";

function ScanningAnimation() {
  return (
    <div className="relative size-48 mx-auto">
      {/* Outer pulsing ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ border: "2px solid rgba(212,175,55,0.4)" }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }}
      />
      {/* Rotating border */}
      <motion.div
        className="absolute inset-2 rounded-full"
        style={{
          border: "2px solid transparent",
          borderTopColor: "#d4af37",
          borderRightColor: "rgba(212,175,55,0.3)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: [0, 0, 1, 1] }}
      />
      {/* Coin placeholder */}
      <div
        className="absolute inset-6 rounded-full flex items-center justify-center"
        style={{ background: "#141419", border: "1px solid #1e1e2a" }}
      >
        <Cpu className="size-10 text-[#d4af37] opacity-70" />
      </div>
      {/* Scan line */}
      <div className="absolute inset-6 rounded-full overflow-hidden">
        <motion.div
          className="absolute left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #d4af37, transparent)" }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: [0, 0, 1, 1] }}
        />
      </div>
    </div>
  );
}

function ResultDisplay() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <CheckCircle2 className="size-5 text-green-500" />
        <span className="text-sm font-semibold text-[#f0f0f5]">Identification Complete</span>
      </div>
      <div className="rounded-xl p-4 space-y-3" style={{ background: "#0f0f14", border: "1px solid #1e1e2a" }}>
        <div>
          <div className="text-xs text-[#8888a0] mb-0.5">Identified As</div>
          <div className="text-sm font-semibold text-[#f0f0f5]">1921 Morgan Silver Dollar</div>
          <div className="text-xs text-[#8888a0]">Philadelphia Mint · USA</div>
        </div>
        <div className="h-px bg-[#1e1e2a]" />
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Condition", value: "Very Fine (VF)" },
            { label: "Confidence", value: "94%" },
            { label: "Est. Value", value: "$42–$55" },
            { label: "Rarity", value: "Common" },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="text-[10px] text-[#8888a0] mb-0.5">{label}</div>
              <div className="text-xs font-semibold text-[#f0f0f5]">{value}</div>
            </div>
          ))}
        </div>
        <div>
          <div className="text-[10px] text-[#8888a0] mb-2">AI Confidence</div>
          <div className="h-1.5 rounded-full" style={{ background: "#1e1e2a" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #d4af37, #e8c84a)" }}
              initial={{ width: 0 }}
              animate={{ width: "94%" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AITeaserSection() {
  const [stage, setStage] = useState<Stage>("idle");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const cycle = () => {
      setStage("idle");
      setProgress(0);
      const t1 = setTimeout(() => setStage("scanning"), 2000);
      let p = 0;
      const progressInterval = setInterval(() => {
        p += 3;
        setProgress(Math.min(p, 100));
        if (p >= 100) clearInterval(progressInterval);
      }, 60);
      const t2 = setTimeout(() => setStage("result"), 4500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearInterval(progressInterval);
      };
    };
    const cleanup = cycle();
    const interval = setInterval(cycle, 9000);
    return () => {
      cleanup?.();
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="py-24 px-4" style={{ background: "#0a0a0f" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Upload UI */}
          <div>
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
              style={{
                background: "rgba(212,175,55,0.10)",
                border: "1px solid rgba(212,175,55,0.25)",
                color: "#d4af37",
              }}
            >
              Coming Soon
            </div>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
              style={{ color: "#f0f0f5" }}
            >
              AI-Powered
              <br />
              Coin Recognition
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: "#8888a0" }}>
              Simply photograph your coin and our AI will identify denomination,
              country, year, mint mark, and current market value — all in seconds.
            </p>

            {/* Drop zone */}
            <div
              className="rounded-2xl p-8 text-center"
              style={{
                background: "#141419",
                border: "2px dashed #1e1e2a",
              }}
            >
              <div
                className="size-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(212,175,55,0.10)" }}
              >
                <Upload className="size-8 text-[#d4af37] opacity-70" />
              </div>
              <p className="text-sm font-medium text-[#f0f0f5] mb-1">
                Drop your coin photo here
              </p>
              <p className="text-xs text-[#8888a0] mb-4">
                PNG, JPG up to 10MB
              </p>
              <button
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                style={{
                  background: "rgba(212,175,55,0.15)",
                  border: "1px solid rgba(212,175,55,0.35)",
                  color: "#d4af37",
                }}
              >
                Browse Files
              </button>
            </div>
          </div>

          {/* Right: Animated results panel */}
          <div
            className="rounded-2xl p-8 min-h-[360px] flex flex-col"
            style={{ background: "#141419", border: "1px solid #1e1e2a" }}
          >
            <div
              className="flex items-center gap-2 pb-4 mb-6"
              style={{ borderBottom: "1px solid #1e1e2a" }}
            >
              <Cpu className="size-4 text-[#d4af37]" />
              <span className="text-sm font-semibold text-[#f0f0f5]">
                Analysis Engine
              </span>
              {stage === "scanning" && (
                <Loader2 className="size-3.5 text-[#d4af37] animate-spin ml-auto" />
              )}
              {stage === "result" && (
                <span
                  className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(34,197,94,0.15)", color: "#22c55e", border: "1px solid rgba(34,197,94,0.3)" }}
                >
                  Complete
                </span>
              )}
            </div>

            <div className="flex-1 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {stage === "idle" && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <div
                      className="size-16 rounded-full flex items-center justify-center mx-auto mb-3"
                      style={{ background: "#1a1a22" }}
                    >
                      <Upload className="size-7 text-[#4a4a60]" />
                    </div>
                    <p className="text-sm text-[#4a4a60]">
                      Awaiting image upload...
                    </p>
                  </motion.div>
                )}

                {stage === "scanning" && (
                  <motion.div
                    key="scanning"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full space-y-4"
                  >
                    <ScanningAnimation />
                    <div className="text-center">
                      <p className="text-sm font-medium text-[#f0f0f5] mb-3">
                        Analyzing image
                        <motion.span
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          ...
                        </motion.span>
                      </p>
                      <div className="h-1.5 rounded-full mx-4" style={{ background: "#1e1e2a" }}>
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${progress}%`,
                            background: "linear-gradient(90deg, #d4af37, #e8c84a)",
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {stage === "result" && (
                  <motion.div key="result" className="w-full">
                    <ResultDisplay />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
