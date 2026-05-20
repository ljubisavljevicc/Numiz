"use client";

import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { WishlistEntry, ConditionGrade } from "@/types";
import type { NumistaTypeDetail } from "@/types/numista";

export function useWishlist() {
  const [wishlist, setWishlist] = useLocalStorage<WishlistEntry[]>("numiz_wishlist", []);

  const addToWishlist = (
    detail: NumistaTypeDetail,
    opts: {
      targetCondition: ConditionGrade;
      priority: "low" | "medium" | "high";
      maxBudget?: number;
    }
  ) => {
    const entry: WishlistEntry = {
      id: crypto.randomUUID(),
      numistaId: detail.id,
      targetCondition: opts.targetCondition,
      priority: opts.priority,
      maxBudget: opts.maxBudget,
      addedDate: new Date().toISOString(),
      found: false,
      snapshot: {
        title: detail.title,
        issuer: detail.issuer.name,
        category: detail.category,
        thumbnail: detail.obverse?.thumbnail,
      },
    };
    setWishlist((prev) => [...prev, entry]);
    return entry;
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((e) => e.id !== id));
  };

  const toggleFound = (id: string) => {
    setWishlist((prev) => prev.map((e) => e.id === id ? { ...e, found: !e.found } : e));
  };

  const updateEntry = (id: string, updates: Partial<WishlistEntry>) => {
    setWishlist((prev) => prev.map((e) => e.id === id ? { ...e, ...updates } : e));
  };

  const isInWishlist = (numistaId: number) =>
    wishlist.some((e) => e.numistaId === numistaId);

  const getWishlistEntry = (numistaId: number) =>
    wishlist.find((e) => e.numistaId === numistaId);

  const completionPercentage = useMemo(() => {
    if (wishlist.length === 0) return 0;
    return Math.round((wishlist.filter((e) => e.found).length / wishlist.length) * 100);
  }, [wishlist]);

  const totalBudgetNeeded = useMemo(
    () => wishlist.filter((e) => !e.found).reduce((sum, e) => sum + (e.maxBudget ?? 0), 0),
    [wishlist]
  );

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    toggleFound,
    updateEntry,
    isInWishlist,
    getWishlistEntry,
    completionPercentage,
    totalBudgetNeeded,
  };
}
