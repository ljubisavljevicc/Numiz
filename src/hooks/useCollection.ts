"use client";

import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { CollectionEntry, CollectionStats, ConditionGrade } from "@/types";
import type { NumistaTypeDetail } from "@/types/numista";

function makeSnapshot(detail: NumistaTypeDetail) {
  const yr = detail.min_year && detail.max_year
    ? detail.min_year === detail.max_year ? String(detail.min_year) : `${detail.min_year}–${detail.max_year}`
    : detail.min_year ? String(detail.min_year) : undefined;
  return {
    title: detail.title,
    issuer: detail.issuer.name,
    category: detail.category,
    thumbnail: detail.obverse?.thumbnail,
    yearRange: yr,
  };
}

export function useCollection() {
  const [rawCollection, setCollection] = useLocalStorage<CollectionEntry[]>("numiz_collection", []);
  // Filter out stale entries that predate the Numista migration (missing numistaId or snapshot)
  const collection = rawCollection.filter((e) => e.numistaId != null && e.snapshot != null);

  const addToCollection = (
    detail: NumistaTypeDetail,
    opts: {
      condition: ConditionGrade;
      quantity: number;
      purchasePrice?: number;
      purchaseDate?: string;
      notes?: string;
      acquiredFrom?: string;
    }
  ) => {
    const entry: CollectionEntry = {
      id: crypto.randomUUID(),
      numistaId: detail.id,
      condition: opts.condition,
      quantity: opts.quantity,
      purchasePrice: opts.purchasePrice,
      purchaseDate: opts.purchaseDate,
      notes: opts.notes,
      acquiredFrom: opts.acquiredFrom,
      addedAt: new Date().toISOString(),
      snapshot: makeSnapshot(detail),
    };
    setCollection((prev) => [...prev, entry]);
    return entry;
  };

  const removeFromCollection = (entryId: string) => {
    setCollection((prev) => prev.filter((e) => e.id !== entryId));
  };

  const updateEntry = (entryId: string, updates: Partial<CollectionEntry>) => {
    setCollection((prev) => prev.map((e) => e.id === entryId ? { ...e, ...updates } : e));
  };

  const isInCollection = (numistaId: number) =>
    collection.some((e) => e.numistaId === numistaId);

  const getEntry = (numistaId: number) =>
    collection.find((e) => e.numistaId === numistaId);

  const getEntryById = (entryId: string) =>
    collection.find((e) => e.id === entryId);

  const stats = useMemo<CollectionStats>(() => {
    const countryBreakdown: Record<string, number> = {};
    const categoryBreakdown = { coin: 0, banknote: 0, other: 0 };
    let totalQuantity = 0;
    let acquisitionCost = 0;

    for (const entry of collection) {
      const qty = entry.quantity ?? 1;
      totalQuantity += qty;
      if (entry.purchasePrice) acquisitionCost += entry.purchasePrice * qty;

      const issuer = entry.snapshot?.issuer ?? "Unknown";
      countryBreakdown[issuer] = (countryBreakdown[issuer] ?? 0) + qty;

      const cat = (entry.snapshot?.category ?? "other") as keyof typeof categoryBreakdown;
      if (cat in categoryBreakdown) categoryBreakdown[cat] += qty;
      else categoryBreakdown.other += qty;
    }

    const topEntry = Object.entries(countryBreakdown).sort(([, a], [, b]) => b - a)[0];

    return {
      totalItems: collection.length,
      totalQuantity,
      acquisitionCost,
      countryBreakdown,
      categoryBreakdown,
      topCountry: topEntry?.[0],
    };
  }, [collection]);

  return {
    collection,
    stats,
    addToCollection,
    removeFromCollection,
    updateEntry,
    isInCollection,
    getEntry,
    getEntryById,
  };
}
