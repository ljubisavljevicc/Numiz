"use client";

import { RARITY_CONFIG } from "@/lib/constants";
import type { SearchFilters, RarityLevel, CurrencyType, MarketTrend } from "@/types";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  filters: SearchFilters;
  onChange: (filters: Partial<SearchFilters>) => void;
  countries: string[];
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <div className="text-[10px] font-semibold uppercase tracking-widest mb-2.5" style={{ color: "#4a4a60" }}>
        {label}
      </div>
      {children}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
  color,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 w-full px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-all"
      )}
      style={{
        background: active ? (color ? `${color}18` : "rgba(212,175,55,0.12)") : "transparent",
        border: `1px solid ${active ? (color ?? "#d4af37") + "50" : "#1e1e2a"}`,
        color: active ? (color ?? "#d4af37") : "#8888a0",
      }}
    >
      {color && (
        <span className="size-2 rounded-full flex-shrink-0" style={{ background: color }} />
      )}
      {children}
    </button>
  );
}

export function FilterPanel({ filters, onChange, countries }: FilterPanelProps) {
  const rarityLevels: RarityLevel[] = [
    "Common",
    "Uncommon",
    "Rare",
    "Very Rare",
    "Extremely Rare",
  ];

  return (
    <div
      className="w-56 flex-shrink-0 rounded-xl p-4"
      style={{ background: "#141419", border: "1px solid #1e1e2a" }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold text-[#f0f0f5]">Filters</span>
        <button
          onClick={() =>
            onChange({ type: "all", rarity: "all", country: "all", trend: "all", yearMin: undefined, yearMax: undefined })
          }
          className="text-xs text-[#8888a0] hover:text-[#d4af37] transition-colors"
        >
          Clear all
        </button>
      </div>

      <FilterGroup label="Type">
        <div className="space-y-1">
          {(["all", "coin", "banknote"] as const).map((type) => (
            <FilterChip
              key={type}
              active={filters.type === type || (!filters.type && type === "all")}
              onClick={() => onChange({ type })}
            >
              {type === "all" ? "All Types" : type.charAt(0).toUpperCase() + type.slice(1) + "s"}
            </FilterChip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Rarity">
        <div className="space-y-1">
          {rarityLevels.map((rarity) => (
            <FilterChip
              key={rarity}
              active={filters.rarity === rarity}
              onClick={() => onChange({ rarity: filters.rarity === rarity ? "all" : rarity })}
              color={RARITY_CONFIG[rarity].color}
            >
              {rarity}
            </FilterChip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Market Trend">
        <div className="space-y-1">
          {(["rising", "stable", "falling"] as MarketTrend[]).map((trend) => {
            const colors = { rising: "#22c55e", stable: "#8888a0", falling: "#ef4444" };
            return (
              <FilterChip
                key={trend}
                active={filters.trend === trend}
                onClick={() => onChange({ trend: filters.trend === trend ? "all" : trend })}
                color={colors[trend]}
              >
                {trend === "rising" ? "↗ Rising" : trend === "stable" ? "→ Stable" : "↘ Falling"}
              </FilterChip>
            );
          })}
        </div>
      </FilterGroup>

      {countries.length > 0 && (
        <FilterGroup label="Country">
          <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
            <FilterChip
              active={!filters.country || filters.country === "all"}
              onClick={() => onChange({ country: "all" })}
            >
              All Countries
            </FilterChip>
            {countries.map((country) => (
              <FilterChip
                key={country}
                active={filters.country === country}
                onClick={() => onChange({ country: filters.country === country ? "all" : country })}
              >
                {country}
              </FilterChip>
            ))}
          </div>
        </FilterGroup>
      )}

      <FilterGroup label="Year Range">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="From"
            value={filters.yearMin ?? ""}
            onChange={(e) => onChange({ yearMin: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full px-2.5 py-1.5 rounded-lg text-xs text-[#f0f0f5] placeholder:text-[#4a4a60] outline-none"
            style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}
          />
          <span className="text-[#4a4a60] text-xs flex-shrink-0">–</span>
          <input
            type="number"
            placeholder="To"
            value={filters.yearMax ?? ""}
            onChange={(e) => onChange({ yearMax: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full px-2.5 py-1.5 rounded-lg text-xs text-[#f0f0f5] placeholder:text-[#4a4a60] outline-none"
            style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}
          />
        </div>
      </FilterGroup>
    </div>
  );
}
