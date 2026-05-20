"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Minus, Coins, FileText } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { NumistaTypeDetail } from "@/types/numista";
import type { ConditionGrade } from "@/types";
import { CONDITION_GRADES, CONDITION_LABELS } from "@/lib/constants";
import { useCollection } from "@/hooks/useCollection";
import { formatValue } from "@/lib/formatters";

interface Props {
  detail: NumistaTypeDetail;
  defaultCondition: ConditionGrade;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddToCollectionDialog({ detail, defaultCondition, open, onOpenChange }: Props) {
  const [condition, setCondition] = useState<ConditionGrade>(defaultCondition);
  const [quantity, setQuantity] = useState(1);
  const [purchasePrice, setPurchasePrice] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [acquiredFrom, setAcquiredFrom] = useState("");
  const [notes, setNotes] = useState("");
  const { addToCollection, isInCollection, getEntry, removeFromCollection } = useCollection();

  const alreadyIn = isInCollection(detail.id);
  const existingEntry = getEntry(detail.id);
  const isBanknote = detail.category === "banknote";
  const thumbnail = detail.obverse?.thumbnail;

  const handleSubmit = () => {
    addToCollection(detail, {
      condition, quantity,
      purchasePrice: purchasePrice ? parseFloat(purchasePrice) : undefined,
      purchaseDate: purchaseDate || undefined,
      acquiredFrom: acquiredFrom || undefined,
      notes: notes || undefined,
    });
    toast.success(`${detail.title} added to collection`);
    onOpenChange(false);
    setQuantity(1); setPurchasePrice(""); setPurchaseDate(""); setAcquiredFrom(""); setNotes("");
  };

  const handleRemove = () => {
    if (existingEntry) { removeFromCollection(existingEntry.id); toast.success("Removed"); onOpenChange(false); }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent style={{ background: "#141419", border: "1px solid #1e1e2a" }} className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[#f0f0f5]">{alreadyIn ? "Manage Entry" : "Add to Collection"}</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-3 p-3 rounded-xl mb-1" style={{ background: "#0f0f14", border: "1px solid #1e1e2a" }}>
          <div className="relative flex-shrink-0 size-12">
            {thumbnail ? (
              <Image src={thumbnail} alt={detail.title} fill className="object-contain rounded-lg" />
            ) : (
              <div className="size-12 rounded-lg flex items-center justify-center" style={{ background: "#1e1e2a" }}>
                {isBanknote ? <FileText className="size-5 text-[#4a4a60]" /> : <Coins className="size-5 text-[#4a4a60]" />}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#f0f0f5] truncate">{detail.title}</div>
            <div className="text-xs text-[#8888a0]">{detail.issuer.name}</div>
          </div>
        </div>

        {alreadyIn && existingEntry ? (
          <div className="space-y-3">
            <div className="p-3 rounded-xl" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)" }}>
              <div className="text-xs font-medium text-[#4ade80] mb-0.5">Already in collection</div>
              <div className="text-xs text-[#8888a0]">
                {existingEntry.condition} · Qty {existingEntry.quantity}
                {existingEntry.purchasePrice && ` · Paid ${formatValue(existingEntry.purchasePrice)}`}
              </div>
            </div>
            <button onClick={handleRemove}
              className="w-full py-2.5 rounded-xl text-sm font-medium"
              style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171" }}>
              Remove from Collection
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <label className="text-xs text-[#8888a0] mb-1.5 block">Condition</label>
              <Select value={condition} onValueChange={(v) => setCondition(v as ConditionGrade)}>
                <SelectTrigger style={{ background: "#0f0f14", border: "1px solid #1e1e2a", color: "#f0f0f5" }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                  {CONDITION_GRADES.map((g) => (
                    <SelectItem key={g} value={g} style={{ color: "#f0f0f5" }}>{g} — {CONDITION_LABELS[g]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs text-[#8888a0] mb-1.5 block">Quantity</label>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="size-8 rounded-lg flex items-center justify-center"
                  style={{ background: "#1e1e2a", border: "1px solid #2a2a38", color: "#8888a0" }}>
                  <Minus className="size-3.5" />
                </button>
                <span className="text-lg font-bold tabular-nums text-[#f0f0f5] w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)}
                  className="size-8 rounded-lg flex items-center justify-center"
                  style={{ background: "#1e1e2a", border: "1px solid #2a2a38", color: "#8888a0" }}>
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs text-[#8888a0] mb-1.5 block">Purchase Price (optional)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#4a4a60]">$</span>
                <input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)}
                  placeholder="0.00" className="w-full pl-7 pr-3 py-2 rounded-lg text-sm outline-none"
                  style={{ background: "#0f0f14", border: "1px solid #1e1e2a", color: "#f0f0f5" }} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[#8888a0] mb-1.5 block">Date Acquired</label>
                <input type="date" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ background: "#0f0f14", border: "1px solid #1e1e2a", color: "#f0f0f5" }} />
              </div>
              <div>
                <label className="text-xs text-[#8888a0] mb-1.5 block">Source</label>
                <input type="text" value={acquiredFrom} onChange={(e) => setAcquiredFrom(e.target.value)}
                  placeholder="eBay, dealer…" className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ background: "#0f0f14", border: "1px solid #1e1e2a", color: "#f0f0f5" }} />
              </div>
            </div>

            <div>
              <label className="text-xs text-[#8888a0] mb-1.5 block">Notes (optional)</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
                placeholder="Any details about this piece…" rows={2}
                className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
                style={{ background: "#0f0f14", border: "1px solid #1e1e2a", color: "#f0f0f5" }} />
            </div>

            <button onClick={handleSubmit}
              className="w-full py-3 rounded-xl text-sm font-semibold transition-all"
              style={{ background: "#d4af37", color: "#0a0a0f" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#e8c84a"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#d4af37"; }}>
              Add to Collection
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
