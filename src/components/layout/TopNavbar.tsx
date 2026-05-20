"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Bell, Menu, Home, Archive, LayoutDashboard, Heart } from "lucide-react";
import { NumizLogo } from "./NumizLogo";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/constants";

const iconMap = {
  Home: <Home className="size-4" />,
  Search: <Search className="size-4" />,
  Archive: <Archive className="size-4" />,
  LayoutDashboard: <LayoutDashboard className="size-4" />,
  Heart: <Heart className="size-4" />,
};

export function TopNavbar() {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 h-16 flex items-center px-4 md:px-6"
      style={{
        background: "rgba(10, 10, 15, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #1e1e2a",
      }}
    >
      {/* Mobile menu */}
      <div className="flex md:hidden mr-3">
        <Sheet>
          <SheetTrigger className="p-2 rounded-lg text-[#8888a0] hover:text-[#f0f0f5] hover:bg-[#1e1e2a] transition-colors" aria-label="Open menu">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-72 border-r border-[#1e1e2a] p-0"
            style={{ background: "#0f0f14" }}
          >
            <div className="flex flex-col h-full">
              <div className="px-6 py-5 border-b border-[#1e1e2a]">
                <NumizLogo />
              </div>
              <nav className="flex-1 p-4 space-y-1">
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
                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                        isActive
                          ? "bg-[#d4af3715] text-[#d4af37]"
                          : "text-[#8888a0] hover:text-[#f0f0f5] hover:bg-[#1e1e2a]"
                      )}
                    >
                      <span className={isActive ? "text-[#d4af37]" : ""}>
                        {iconMap[link.icon as keyof typeof iconMap]}
                      </span>
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Logo */}
      <NumizLogo />

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-1 ml-8">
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
                "flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "text-[#d4af37] bg-[#d4af3710]"
                  : "text-[#8888a0] hover:text-[#f0f0f5] hover:bg-[#1e1e2a]"
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Right actions */}
      <div className="ml-auto flex items-center gap-2">
        <Link
          href="/search"
          className="p-2 rounded-lg text-[#8888a0] hover:text-[#f0f0f5] hover:bg-[#1e1e2a] transition-colors"
          aria-label="Search"
        >
          <Search className="size-4.5" />
        </Link>
        <button
          className="p-2 rounded-lg text-[#8888a0] hover:text-[#f0f0f5] hover:bg-[#1e1e2a] transition-colors"
          aria-label="Notifications"
        >
          <Bell className="size-4.5" />
        </button>
        <div
          className="size-8 rounded-full flex items-center justify-center text-xs font-semibold ml-1"
          style={{
            background: "linear-gradient(135deg, #d4af37 0%, #b8941f 100%)",
            color: "#0a0a0f",
          }}
        >
          C
        </div>
      </div>
    </header>
  );
}
