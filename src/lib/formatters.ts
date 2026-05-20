import type { ConditionGrade } from "@/types";
import { CONDITION_LABELS } from "./constants";

export function formatValue(value: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatValueCompact(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value}`;
}

export function formatMintage(mintage: number | undefined): string {
  if (!mintage) return "Unknown";
  if (mintage >= 1_000_000) return `${(mintage / 1_000_000).toFixed(1)}M`;
  if (mintage >= 1_000) return `${(mintage / 1_000).toFixed(0)}K`;
  return mintage.toLocaleString();
}

export function formatCondition(grade: ConditionGrade): string {
  return CONDITION_LABELS[grade];
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getMinValue(conditionValues: Record<string, number | undefined>): number {
  const values = Object.values(conditionValues).filter((v): v is number => v !== undefined);
  return values.length > 0 ? Math.min(...values) : 0;
}

export function getMaxValue(conditionValues: Record<string, number | undefined>): number {
  const values = Object.values(conditionValues).filter((v): v is number => v !== undefined);
  return values.length > 0 ? Math.max(...values) : 0;
}

export function getProfitLoss(currentValue: number, purchasePrice: number): {
  amount: number;
  percent: number;
  isProfit: boolean;
} {
  const amount = currentValue - purchasePrice;
  const percent = purchasePrice > 0 ? (amount / purchasePrice) * 100 : 0;
  return { amount, percent, isProfit: amount >= 0 };
}
