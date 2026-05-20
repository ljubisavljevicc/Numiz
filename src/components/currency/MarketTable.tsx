import type { MockListing } from "@/types";
import { CONDITION_SHORT_LABELS } from "@/lib/constants";
import { ExternalLink } from "lucide-react";
import { formatValue } from "@/lib/formatters";

const PLATFORM_COLORS: Record<MockListing["platform"], string> = {
  "eBay": "#e53e3e",
  "Delcampe": "#f6ad55",
  "MA-Shops": "#48bb78",
  "Heritage Auctions": "#9f7aea",
};

interface MarketTableProps {
  listings: MockListing[];
}

export function MarketTable({ listings }: MarketTableProps) {
  if (listings.length === 0) {
    return (
      <div className="text-center py-8 text-sm text-[#8888a0]">
        No listings available
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {listings.map((listing, i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-3.5 rounded-xl"
          style={{ background: "#141419", border: "1px solid #1e1e2a" }}
        >
          {/* Platform badge */}
          <div
            className="flex-shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-md"
            style={{
              background: `${PLATFORM_COLORS[listing.platform]}18`,
              border: `1px solid ${PLATFORM_COLORS[listing.platform]}40`,
              color: PLATFORM_COLORS[listing.platform],
              minWidth: "80px",
              textAlign: "center",
            }}
          >
            {listing.platform}
          </div>

          {/* Seller */}
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-[#f0f0f5] truncate">
              {listing.seller}
            </div>
            {listing.type === "auction" && listing.endTime && (
              <div className="text-[10px] text-[#8888a0]">
                Ends in {listing.endTime}
                {listing.bids != null && ` · ${listing.bids} bids`}
              </div>
            )}
          </div>

          {/* Condition */}
          <div
            className="text-[10px] font-semibold px-2 py-0.5 rounded-md flex-shrink-0"
            style={{ background: "#1e1e2a", color: "#8888a0" }}
          >
            {CONDITION_SHORT_LABELS[listing.condition]}
          </div>

          {/* Type badge */}
          <div
            className="text-[10px] font-medium px-2 py-0.5 rounded-md flex-shrink-0 hidden sm:block"
            style={{
              background: listing.type === "auction" ? "rgba(168,85,247,0.12)" : "rgba(34,197,94,0.12)",
              border: `1px solid ${listing.type === "auction" ? "rgba(168,85,247,0.3)" : "rgba(34,197,94,0.3)"}`,
              color: listing.type === "auction" ? "#c084fc" : "#4ade80",
            }}
          >
            {listing.type === "auction" ? "Auction" : "Fixed"}
          </div>

          {/* Price */}
          <div className="text-sm font-bold tabular-nums flex-shrink-0" style={{ color: "#d4af37" }}>
            {formatValue(listing.price, listing.currency)}
          </div>

          {/* Link */}
          <button
            className="p-1.5 rounded-lg flex-shrink-0 text-[#8888a0] hover:text-[#f0f0f5] transition-colors"
            style={{ background: "#1e1e2a" }}
            aria-label="View listing"
          >
            <ExternalLink className="size-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
