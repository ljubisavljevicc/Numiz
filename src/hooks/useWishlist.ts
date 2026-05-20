"use client";

import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { WishlistEntry, ConditionGrade } from "@/types";
import currenciesData from "@/data/currencies.json";
import type { Currency } from "@/types";

const currencies = currenciesData as Currency[];

export function useWishlist() {
  const [wishlist, setWishlist] = useLocalStorage<WishlistEntry[]>(
    "numiz_wishlist",
    []
  );

  const addToWishlist = (entry: Omit<WishlistEntry, "id" | "addedDate" | "found">) => {
    const newEntry: WishlistEntry = {
      ...entry,
      id: crypto.randomUUID(),
      addedDate: new Date().toISOString(),
      found: false,
    };
    setWishlist((prev) => [...prev, newEntry]);
    return newEntry;
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((e) => e.id !== id));
  };

  const toggleFound = (id: string) => {
    setWishlist((prev) =>
      prev.map((e) => (e.id === id ? { ...e, found: !e.found } : e))
    );
  };

  const updateEntry = (id: string, updates: Partial<WishlistEntry>) => {
    setWishlist((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  };

  const isInWishlist = (currencyId: string): boolean => {
    return wishlist.some((e) => e.currencyId === currencyId);
  };

  const getEntry = (currencyId: string): WishlistEntry | undefined => {
    return wishlist.find((e) => e.currencyId === currencyId);
  };

  const completionPercentage = useMemo(() => {
    if (wishlist.length === 0) return 0;
    const found = wishlist.filter((e) => e.found).length;
    return Math.round((found / wishlist.length) * 100);
  }, [wishlist]);

  const totalBudgetNeeded = useMemo(() => {
    return wishlist
      .filter((e) => !e.found)
      .reduce((sum, entry) => {
        const currency = currencies.find((c) => c.id === entry.currencyId);
        if (!currency) return sum;
        const value =
          entry.maxBudget ??
          currency.conditionValues[entry.targetCondition as ConditionGrade] ??
          0;
        return sum + value;
      }, 0);
  }, [wishlist]);

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    toggleFound,
    updateEntry,
    isInWishlist,
    getEntry,
    completionPercentage,
    totalBudgetNeeded,
  };
}
