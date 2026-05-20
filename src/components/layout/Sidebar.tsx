"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Home,
  Search,
  Archive,
  LayoutDashboard,
  Heart,
  TrendingUp,
} from "lucide-react";
import { NumizLogo } from "./NumizLogo";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";
import { useCollection } from "@/hooks/useCollection";
import { formatValueCompact } from "@/lib/formatters";

const iconMap = {
  Home: <Home className="size-4.5" />,
  Search: <Search className="size-4.5" />,
  Archive: <Archive className="size-4.5" />,
  LayoutDashboard: <LayoutDashboard className="size-4.5" />,
  Heart: <Heart className="size-4.5" />,
};

export function Sidebar() {
  const pathname = usePathname();
  const { stats } = useCollection();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <aside
      className="hidden lg:flex flex-col w-60 h-screen sticky top-0 flex-shrink-0"
      style={{
        background: "#0f0f14",
        borderRight: "1px solid #1e1e2a",
      }}
    >
      {/* Logo */}
      <div className="px-5 h-16 flex items-center border-b border-[#1e1e2a]">
        <NumizLogo />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-0.5">
        {NAV_LINKS.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                isActive
                  ? "bg-[#d4af3712] text-[#d4af37]"
                  : "text-[#8888a0] hover:text-[#d0d0e0] hover:bg-[#1a1a22]"
              )}
              style={
                isActive
                  ? { borderLeft: "2px solid #d4af37", marginLeft: "-1px" }
                  : { borderLeft: "2px solid transparent", marginLeft: "-1px" }
              }
            >
              <span
                className={cn(
                  "transition-colors",
                  isActive ? "text-[#d4af37]" : "text-[#6060788]"
                )}
              >
                {iconMap[link.icon as keyof typeof iconMap]}
              </span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Collection summary — only after mount to avoid SSR/client mismatch */}
      {mounted && stats.totalItems > 0 && (
        <div
          className="mx-3 mb-3 rounded-xl p-4"
          style={{ background: "#141419", border: "1px solid #1e1e2a" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="size-3.5 text-[#d4af37]" />
            <span className="text-xs font-medium text-[#8888a0] uppercase tracking-wider">
              Collection
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#8888a0]">Items</span>
              <span className="text-xs font-semibold text-[#f0f0f5] tabular-nums">
                {stats.totalItems}
              </span>
            </div>
            {stats.acquisitionCost > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8888a0]">Spent</span>
                <span className="text-xs font-semibold tabular-nums" style={{ color: "#d4af37" }}>
                  {formatValueCompact(stats.acquisitionCost)}
                </span>
              </div>
            )}
            {stats.topCountry && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8888a0]">Top Country</span>
                <span className="text-xs font-medium text-[#d0d0e0] truncate max-w-[100px]">
                  {stats.topCountry}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
