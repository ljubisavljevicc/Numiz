export type ConditionGrade = "P" | "G" | "VG" | "F" | "VF" | "XF" | "UNC";
export type RarityLevel = "Common" | "Uncommon" | "Rare" | "Very Rare" | "Extremely Rare";
export type MarketTrend = "rising" | "stable" | "falling";
export type CurrencyType = "coin" | "banknote";

export interface MockListing {
  platform: "eBay" | "Delcampe" | "MA-Shops" | "Heritage Auctions";
  seller: string;
  condition: ConditionGrade;
  price: number;
  currency: "USD" | "EUR";
  endTime?: string;
  type: "fixed" | "auction";
  bids?: number;
}

export interface Currency {
  id: string;
  title: string;
  country: string;
  year: number;
  denomination: string;
  type: CurrencyType;
  material?: string;
  description: string;
  obverse?: string;
  reverse?: string;
  diameter?: number;
  weight?: number;
  mintage?: number;
  series?: string;
  conditionValues: {
    P?: number;
    G?: number;
    VG?: number;
    F?: number;
    VF?: number;
    XF?: number;
    UNC?: number;
  };
  rarity: RarityLevel;
  marketTrend: MarketTrend;
  historicalData: { year: number; value: number }[];
  mockListings: MockListing[];
  tags: string[];
  image: string;
}

export interface CollectionEntry {
  id: string;
  currencyId: string;
  condition: ConditionGrade;
  quantity: number;
  purchasePrice?: number;
  purchaseDate?: string;
  notes?: string;
  acquiredFrom?: string;
  addedAt: string;
}

export interface WishlistEntry {
  id: string;
  currencyId: string;
  targetCondition: ConditionGrade;
  maxBudget?: number;
  priority: "low" | "medium" | "high";
  addedDate: string;
  found: boolean;
}

export interface CollectionStats {
  totalItems: number;
  totalQuantity: number;
  estimatedValue: number;
  topCountry: string;
  rarityBreakdown: Partial<Record<RarityLevel, number>>;
  countryBreakdown: Record<string, number>;
  typeBreakdown: { coins: number; banknotes: number };
  mostValuableEntry?: { entry: CollectionEntry; currency: Currency; value: number };
}

export interface SearchFilters {
  query: string;
  type?: CurrencyType | "all";
  rarity?: RarityLevel | "all";
  country?: string;
  yearMin?: number;
  yearMax?: number;
  trend?: MarketTrend | "all";
  sort?: "relevance" | "value-high" | "value-low" | "year-asc" | "year-desc" | "rarity";
}
