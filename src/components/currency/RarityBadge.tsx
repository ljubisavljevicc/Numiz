import { cn } from "@/lib/utils";
import { RARITY_CONFIG } from "@/lib/constants";
type RarityLevel = "Common" | "Uncommon" | "Rare" | "Very Rare" | "Extremely Rare";

interface RarityBadgeProps {
  rarity: string;
  size?: "sm" | "md";
  className?: string;
}

export function RarityBadge({ rarity, size = "sm", className }: RarityBadgeProps) {
  const config = RARITY_CONFIG[rarity as RarityLevel] ?? RARITY_CONFIG["Common"];
  const isExtreme = rarity === "Extremely Rare";

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1",
        isExtreme && "animate-pulse",
        className
      )}
      style={{
        color: config.color,
        background: config.bgColor,
        border: `1px solid ${config.borderColor}`,
        boxShadow: isExtreme ? `0 0 8px ${config.color}40` : undefined,
      }}
    >
      {rarity}
    </span>
  );
}
