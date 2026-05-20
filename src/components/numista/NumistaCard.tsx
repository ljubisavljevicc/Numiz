"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Coins, FileText } from "lucide-react";
import type { NumistaTypeSummary } from "@/types/numista";

interface NumistaCardProps {
  item: NumistaTypeSummary;
  variant?: "grid" | "list";
  href?: string;
  onClick?: () => void;
  isInCollection?: boolean;
}

export function NumistaCard({ item, onClick, href, variant = "grid", isInCollection }: NumistaCardProps) {
  const [obvError, setObvError] = useState(false);
  const [revError, setRevError] = useState(false);
  const isBanknote = item.category === "banknote";
  const yearRange = item.min_year && item.max_year
    ? item.min_year === item.max_year ? String(item.min_year) : `${item.min_year}–${item.max_year}`
    : item.min_year ? String(item.min_year) : "—";

  const content = variant === "list" ? (
    <div
      className="flex items-center gap-4 p-3.5 rounded-xl cursor-pointer"
      style={{ background: "#141419", border: "1px solid #1e1e2a", transition: "border-color 0.15s, background 0.15s" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#d4af3740"; (e.currentTarget as HTMLDivElement).style.background = "#1a1a22"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#1e1e2a"; (e.currentTarget as HTMLDivElement).style.background = "#141419"; }}
    >
      <div className="relative size-14 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "#1e1e2a" }}>
        {item.obverse_thumbnail && !obvError
          ? <Image src={item.obverse_thumbnail} alt={item.title} fill className="object-cover" onError={() => setObvError(true)} />
          : <div className="w-full h-full flex items-center justify-center">
              {isBanknote ? <FileText className="size-5 text-[#4a4a60]" /> : <Coins className="size-5 text-[#4a4a60]" />}
            </div>
        }
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-[#f0f0f5] truncate">{item.title}</span>
          {isInCollection && (
            <span className="text-[9px] px-1.5 py-0.5 rounded-full font-medium flex-shrink-0"
              style={{ background: "#d4af3718", color: "#d4af37", border: "1px solid #d4af3730" }}>Owned</span>
          )}
        </div>
        <div className="text-xs text-[#8888a0]">{item.issuer.name} · {yearRange}</div>
      </div>
      <span className="text-[10px] px-2 py-0.5 rounded-full capitalize font-medium flex-shrink-0"
        style={{ background: isBanknote ? "rgba(59,130,246,0.12)" : "rgba(212,175,55,0.10)", color: isBanknote ? "#3b82f6" : "#d4af37", border: `1px solid ${isBanknote ? "rgba(59,130,246,0.25)" : "rgba(212,175,55,0.25)"}` }}>
        {item.category}
      </span>
    </div>
  ) : (
    <div
      className="rounded-xl overflow-hidden cursor-pointer"
      style={{ background: "#141419", border: "1px solid #1e1e2a", transition: "border-color 0.15s, background 0.15s" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#d4af3745"; (e.currentTarget as HTMLDivElement).style.background = "#1a1a22"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#1e1e2a"; (e.currentTarget as HTMLDivElement).style.background = "#141419"; }}
    >
      <div className="relative w-full flex items-center justify-center overflow-hidden gap-1 p-2"
        style={{ background: "#0f0f14", height: "150px" }}>
        {item.obverse_thumbnail && !obvError && (
          <div className="relative" style={{ width: isBanknote ? "95%" : "48%", height: "100%" }}>
            <Image src={item.obverse_thumbnail} alt="Obverse" fill className="object-contain" onError={() => setObvError(true)} />
          </div>
        )}
        {item.reverse_thumbnail && !revError && !isBanknote && (
          <div className="relative" style={{ width: "48%", height: "100%" }}>
            <Image src={item.reverse_thumbnail} alt="Reverse" fill className="object-contain" onError={() => setRevError(true)} />
          </div>
        )}
        {(!item.obverse_thumbnail || obvError) && (
          <div className="w-full h-full flex items-center justify-center">
            {isBanknote ? <FileText className="size-10 text-[#2a2a38]" /> : <Coins className="size-10 text-[#2a2a38]" />}
          </div>
        )}
        <div className="absolute top-2 right-2 flex items-center gap-1">
          {isInCollection && (
            <span className="text-[9px] px-1.5 py-0.5 rounded-md font-semibold"
              style={{ background: "rgba(10,10,15,0.9)", border: "1px solid rgba(212,175,55,0.3)", color: "#d4af37" }}>✓ Owned</span>
          )}
          <span className="text-[9px] px-1.5 py-0.5 rounded-md capitalize font-medium"
            style={{ background: "rgba(10,10,15,0.9)", border: "1px solid #1e1e2a", color: isBanknote ? "#3b82f6" : "#d4af37" }}>
            {item.category}
          </span>
        </div>
      </div>
      <div className="p-3">
        <div className="text-[11px] text-[#8888a0] mb-1">{item.issuer.name} · {yearRange}</div>
        <h3 className="text-sm font-semibold text-[#f0f0f5] leading-snug line-clamp-2">{item.title}</h3>
        {item.object_type && <p className="text-[10px] text-[#4a4a60] mt-0.5 truncate">{item.object_type.name}</p>}
      </div>
    </div>
  );

  if (href) {
    return (
      <motion.div whileHover={variant === "grid" ? { y: -3 } : { x: 2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.12 }}>
        <Link href={href}>{content}</Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={variant === "grid" ? { y: -3 } : { x: 2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.12 }}
      onClick={onClick}
    >
      {content}
    </motion.div>
  );
}
