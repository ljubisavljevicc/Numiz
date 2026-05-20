"use client";

import { useMemo } from "react";
import type { Currency, SearchFilters, RarityLevel } from "@/types";

const RARITY_ORDER: RarityLevel[] = [
  "Common",
  "Uncommon",
  "Rare",
  "Very Rare",
  "Extremely Rare",
];

function matchesQuery(currency: Currency, query: string): boolean {
  if (!query.trim()) return true;
  const tokens = query.toLowerCase().trim().split(/\s+/);
  const searchable = [
    currency.title,
    currency.country,
    currency.denomination,
    currency.series ?? "",
    ...(currency.tags ?? []),
    String(currency.year),
    currency.material ?? "",
  ]
    .join(" ")
    .toLowerCase();

  return tokens.every((token) => searchable.includes(token));
}

export function useSearch(currencies: Currency[], filters: SearchFilters) {
  const results = useMemo(() => {
    let filtered = currencies.filter((c) => {
      if (!matchesQuery(c, filters.query)) return false;
      if (filters.type && filters.type !== "all" && c.type !== filters.type)
        return false;
      if (
        filters.rarity &&
        filters.rarity !== "all" &&
        c.rarity !== filters.rarity
      )
        return false;
      if (
        filters.country &&
        filters.country !== "all" &&
        c.country !== filters.country
      )
        return false;
      if (filters.yearMin && c.year < filters.yearMin) return false;
      if (filters.yearMax && c.year > filters.yearMax) return false;
      if (
        filters.trend &&
        filters.trend !== "all" &&
        c.marketTrend !== filters.trend
      )
        return false;
      return true;
    });

    const sort = filters.sort ?? "relevance";

    if (sort === "value-high") {
      filtered = filtered.sort((a, b) => {
        const aMax = Math.max(...Object.values(a.conditionValues).filter((v): v is number => v !== undefined));
        const bMax = Math.max(...Object.values(b.conditionValues).filter((v): v is number => v !== undefined));
        return bMax - aMax;
      });
    } else if (sort === "value-low") {
      filtered = filtered.sort((a, b) => {
        const aMin = Math.min(...Object.values(a.conditionValues).filter((v): v is number => v !== undefined));
        const bMin = Math.min(...Object.values(b.conditionValues).filter((v): v is number => v !== undefined));
        return aMin - bMin;
      });
    } else if (sort === "year-asc") {
      filtered = filtered.sort((a, b) => a.year - b.year);
    } else if (sort === "year-desc") {
      filtered = filtered.sort((a, b) => b.year - a.year);
    } else if (sort === "rarity") {
      filtered = filtered.sort(
        (a, b) =>
          RARITY_ORDER.indexOf(b.rarity) - RARITY_ORDER.indexOf(a.rarity)
      );
    }

    return filtered;
  }, [currencies, filters]);

  return results;
}
