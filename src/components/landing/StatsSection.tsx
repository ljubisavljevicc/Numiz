"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v).toLocaleString());
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      animate(motionVal, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1] });
    }
  }, [isInView, to, motionVal]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const stats = [
  { value: 2400, suffix: "+", label: "Items Catalogued" },
  { value: 85, suffix: "+", label: "Countries Covered" },
  { value: 7, suffix: " grades", label: "Condition Grades" },
  { value: 1923, suffix: "", label: "Oldest Item (Year)" },
];

export function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="py-16 px-4"
      style={{ background: "#0d0d12", borderTop: "1px solid #1e1e2a", borderBottom: "1px solid #1e1e2a" }}
    >
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="text-center"
            >
              <div
                className="text-3xl sm:text-4xl font-bold tabular-nums mb-1"
                style={{ color: "#d4af37" }}
              >
                <CountUp to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm" style={{ color: "#8888a0" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
