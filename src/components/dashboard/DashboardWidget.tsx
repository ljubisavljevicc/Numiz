"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface DashboardWidgetProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: number;
  variant?: "default" | "gold";
  animateNumber?: boolean;
  rawNumber?: number;
  className?: string;
}

function AnimatedNumber({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    animate(count, to, { duration: 1.5, ease: [0.16, 1, 0.3, 1] });
  }, [to, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export function DashboardWidget({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = "default",
  animateNumber,
  rawNumber,
  className,
}: DashboardWidgetProps) {
  const isGold = variant === "gold";

  return (
    <div
      className={cn("rounded-xl p-5 relative overflow-hidden", className)}
      style={{
        background: isGold ? "linear-gradient(135deg, #1a1400 0%, #141419 100%)" : "#141419",
        border: `1px solid ${isGold ? "rgba(212,175,55,0.25)" : "#1e1e2a"}`,
      }}
    >
      {isGold && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 40% at 0% 0%, rgba(212,175,55,0.08), transparent)",
          }}
        />
      )}

      {/* Icon */}
      <div
        className="size-9 rounded-lg flex items-center justify-center absolute top-4 right-4"
        style={{
          background: isGold ? "rgba(212,175,55,0.12)" : "#1e1e2a",
        }}
      >
        <Icon
          className="size-4"
          style={{ color: isGold ? "#d4af37" : "#8888a0" }}
        />
      </div>

      {/* Title */}
      <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#8888a0" }}>
        {title}
      </div>

      {/* Value */}
      <div
        className="text-3xl font-bold tabular-nums leading-none mb-1"
        style={{ color: isGold ? "#d4af37" : "#f0f0f5" }}
      >
        {animateNumber && rawNumber !== undefined ? (
          <AnimatedNumber to={rawNumber} />
        ) : (
          value
        )}
      </div>

      {/* Subtitle / trend */}
      <div className="flex items-center gap-2 mt-1">
        {subtitle && (
          <span className="text-xs text-[#8888a0]">{subtitle}</span>
        )}
        {trend !== undefined && (
          <span
            className="text-xs font-medium"
            style={{ color: trend >= 0 ? "#4ade80" : "#f87171" }}
          >
            {trend >= 0 ? "+" : ""}{trend.toFixed(1)}%
          </span>
        )}
      </div>
    </div>
  );
}
