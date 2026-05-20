"use client";

import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { CollectionEntry, CollectionStats, ConditionGrade } from "@/types";
import currenciesData from "@/data/currencies.json";
import type { Currency } from "@/types";

const currencies = currenciesData as Currency[];

export function useCollection() {
  const [collection, setCollection] = useLocalStorage<CollectionEntry[]>(
    "numiz_collection",
    []
  );

  const addToCollection = (
    entry: Omit<CollectionEntry, "id" | "addedAt">
  ) => {
    const newEntry: CollectionEntry = {
      ...entry,
      id: crypto.randomUUID(),
      addedAt: new Date().toISOString(),
    };
    setCollection((prev) => [...prev, newEntry]);
    return newEntry;
  };

  const removeFromCollection = (id: string) => {
    setCollection((prev) => prev.filter((e) => e.id !== id));
  };

  const updateEntry = (id: string, updates: Partial<CollectionEntry>) => {
    setCollection((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  };

  const isInCollection = (currencyId: string): boolean => {
    return collection.some((e) => e.currencyId === currencyId);
  };

  const getEntry = (currencyId: string): CollectionEntry | undefined => {
    return collection.find((e) => e.currencyId === currencyId);
  };

  const getEntryById = (id: string): CollectionEntry | undefined => {
    return collection.find((e) => e.id === id);
  };

  const stats = useMemo((): CollectionStats => {
    const totalItems = collection.length;
    const totalQuantity = collection.reduce((sum, e) => sum + e.quantity, 0);

    let estimatedValue = 0;
    const countryBreakdown: Record<string, number> = {};
    const rarityBreakdown: Partial<Record<string, number>> = {};
    let coinsCount = 0;
    let banknotesCount = 0;
    let mostValuableEntry: CollectionStats["mostValuableEntry"] = undefined;
    let maxValue = 0;

    for (const entry of collection) {
      const currency = currencies.find((c) => c.id === entry.currencyId);
      if (!currency) continue;

      const value =
        (currency.conditionValues[entry.condition as ConditionGrade] ?? 0) *
        entry.quantity;
      estimatedValue += value;

      if (value > maxValue) {
        maxValue = value;
        mostValuableEntry = { entry, currency, value };
      }

      countryBreakdown[currency.country] =
        (countryBreakdown[currency.country] ?? 0) + 1;
      rarityBreakdown[currency.rarity] =
        ((rarityBreakdown[currency.rarity] as number) ?? 0) + 1;

      if (currency.type === "coin") coinsCount++;
      else banknotesCount++;
    }

    const topCountry =
      Object.entries(countryBreakdown).sort(([, a], [, b]) => b - a)[0]?.[0] ??
      "";

    return {
      totalItems,
      totalQuantity,
      estimatedValue,
      topCountry,
      rarityBreakdown,
      countryBreakdown,
      typeBreakdown: { coins: coinsCount, banknotes: banknotesCount },
      mostValuableEntry,
    };
  }, [collection]);

  return {
    collection,
    addToCollection,
    removeFromCollection,
    updateEntry,
    isInCollection,
    getEntry,
    getEntryById,
    stats,
  };
}
