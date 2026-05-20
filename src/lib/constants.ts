import type { ConditionGrade } from "@/types";

type RarityLevel = "Common" | "Uncommon" | "Rare" | "Very Rare" | "Extremely Rare";
type MarketTrend = "rising" | "stable" | "falling";

export const RARITY_CONFIG: Record<RarityLevel, {
  color: string;
  bgColor: string;
  borderColor: string;
  label: string;
}> = {
  "Common": {
    color: "#9ca3af",
    bgColor: "rgba(107, 114, 128, 0.15)",
    borderColor: "rgba(107, 114, 128, 0.3)",
    label: "Common",
  },
  "Uncommon": {
    color: "#22c55e",
    bgColor: "rgba(34, 197, 94, 0.12)",
    borderColor: "rgba(34, 197, 94, 0.3)",
    label: "Uncommon",
  },
  "Rare": {
    color: "#60a5fa",
    bgColor: "rgba(59, 130, 246, 0.12)",
    borderColor: "rgba(59, 130, 246, 0.3)",
    label: "Rare",
  },
  "Very Rare": {
    color: "#c084fc",
    bgColor: "rgba(168, 85, 247, 0.12)",
    borderColor: "rgba(168, 85, 247, 0.3)",
    label: "Very Rare",
  },
  "Extremely Rare": {
    color: "#f87171",
    bgColor: "rgba(239, 68, 68, 0.12)",
    borderColor: "rgba(239, 68, 68, 0.3)",
    label: "Extremely Rare",
  },
};

export const CONDITION_GRADES: ConditionGrade[] = ["P", "G", "VG", "F", "VF", "XF", "UNC"];

export const CONDITION_LABELS: Record<ConditionGrade, string> = {
  P: "Poor (P)",
  G: "Good (G)",
  VG: "Very Good (VG)",
  F: "Fine (F)",
  VF: "Very Fine (VF)",
  XF: "Extremely Fine (XF)",
  UNC: "Uncirculated (UNC)",
};

export const CONDITION_SHORT_LABELS: Record<ConditionGrade, string> = {
  P: "P",
  G: "G",
  VG: "VG",
  F: "F",
  VF: "VF",
  XF: "XF",
  UNC: "UNC",
};

export const TREND_CONFIG: Record<MarketTrend, {
  label: string;
  color: string;
  icon: string;
}> = {
  rising: { label: "Rising", color: "#22c55e", icon: "↗" },
  stable: { label: "Stable", color: "#8888a0", icon: "→" },
  falling: { label: "Falling", color: "#ef4444", icon: "↘" },
};

export const PRIORITY_CONFIG = {
  low: { label: "Low", color: "#6b7280", borderColor: "#374151" },
  medium: { label: "Medium", color: "#f59e0b", borderColor: "#92400e" },
  high: { label: "High", color: "#ef4444", borderColor: "#991b1b" },
};

export const NAV_LINKS = [
  { href: "/", label: "Home", icon: "Home" },
  { href: "/search", label: "Search", icon: "Search" },
  { href: "/collection", label: "Collection", icon: "Archive" },
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/wishlist", label: "Wishlist", icon: "Heart" },
];
