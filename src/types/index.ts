export type ConditionGrade = "P" | "G" | "VG" | "F" | "VF" | "XF" | "UNC";

export interface CollectionEntry {
  id: string;
  numistaId: number;
  condition: ConditionGrade;
  quantity: number;
  purchasePrice?: number;
  purchaseDate?: string;
  notes?: string;
  acquiredFrom?: string;
  addedAt: string;
  snapshot: {
    title: string;
    issuer: string;
    category: string;
    thumbnail?: string;
    yearRange?: string;
  };
}

export interface WishlistEntry {
  id: string;
  numistaId: number;
  targetCondition: ConditionGrade;
  maxBudget?: number;
  priority: "low" | "medium" | "high";
  addedDate: string;
  found: boolean;
  snapshot: {
    title: string;
    issuer: string;
    category: string;
    thumbnail?: string;
  };
}

export interface CollectionStats {
  totalItems: number;
  totalQuantity: number;
  acquisitionCost: number;
  countryBreakdown: Record<string, number>;
  categoryBreakdown: { coin: number; banknote: number; other: number };
  topCountry?: string;
}

export interface SearchFilters {
  query: string;
  category?: string;
  sort?: string;
}
