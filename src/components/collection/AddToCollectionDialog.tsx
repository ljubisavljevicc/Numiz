"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Currency, ConditionGrade, CollectionEntry } from "@/types";
import { CONDITION_GRADES, CONDITION_LABELS } from "@/lib/constants";
import { formatValue } from "@/lib/formatters";
import { useCollection } from "@/hooks/useCollection";
import { Plus, Minus } from "lucide-react";

interface AddToCollectionDialogProps {
  currency: Currency;
  defaultCondition?: ConditionGrade;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editEntry?: CollectionEntry;
}

export function AddToCollectionDialog({
  currency,
  defaultCondition = "VF",
  open,
  onOpenChange,
  editEntry,
}: AddToCollectionDialogProps) {
  const { addToCollection, updateEntry } = useCollection();

  const [condition, setCondition] = useState<ConditionGrade>(
    editEntry?.condition ?? defaultCondition
  );
  const [quantity, setQuantity] = useState(editEntry?.quantity ?? 1);
  const [purchasePrice, setPurchasePrice] = useState(
    editEntry?.purchasePrice?.toString() ?? ""
  );
  const [purchaseDate, setPurchaseDate] = useState(
    editEntry?.purchaseDate ?? ""
  );
  const [notes, setNotes] = useState(editEntry?.notes ?? "");
  const [acquiredFrom, setAcquiredFrom] = useState(
    editEntry?.acquiredFrom ?? ""
  );

  const currentValue = currency.conditionValues[condition];
  const isEdit = !!editEntry;

  const handleSubmit = () => {
    const entryData = {
      currencyId: currency.id,
      condition,
      quantity,
      purchasePrice: purchasePrice ? parseFloat(purchasePrice) : undefined,
      purchaseDate: purchaseDate || undefined,
      notes: notes || undefined,
      acquiredFrom: acquiredFrom || undefined,
    };

    if (isEdit && editEntry) {
      updateEntry(editEntry.id, entryData);
      toast.success("Collection entry updated");
    } else {
      addToCollection(entryData);
      toast.success(`${currency.title} added to collection`);
    }

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-md"
        style={{
          background: "#141419",
          border: "1px solid #1e1e2a",
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-[#f0f0f5]">
            {isEdit ? "Edit Collection Entry" : "Add to Collection"}
          </DialogTitle>
          <p className="text-sm text-[#8888a0]">{currency.title}</p>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Condition */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2 block">
              Condition
            </label>
            <Select value={condition} onValueChange={(v) => setCondition(v as ConditionGrade)}>
              <SelectTrigger
                className="w-full"
                style={{ background: "#1a1a22", border: "1px solid #1e1e2a", color: "#f0f0f5" }}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}>
                {CONDITION_GRADES.map((grade) => {
                  const val = currency.conditionValues[grade];
                  return (
                    <SelectItem
                      key={grade}
                      value={grade}
                      className="text-[#f0f0f5]"
                      disabled={!val}
                    >
                      <span>{CONDITION_LABELS[grade]}</span>
                      {val && (
                        <span className="ml-2 text-[#d4af37] text-xs">
                          {formatValue(val)}
                        </span>
                      )}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            {currentValue && (
              <p className="text-xs text-[#8888a0] mt-1">
                Market value:{" "}
                <span className="text-[#d4af37] font-semibold">
                  {formatValue(currentValue)}
                </span>
              </p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2 block">
              Quantity
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="size-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ background: "#1a1a22", border: "1px solid #1e1e2a", color: "#8888a0" }}
              >
                <Minus className="size-3.5" />
              </button>
              <span className="text-lg font-semibold text-[#f0f0f5] w-8 text-center tabular-nums">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="size-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ background: "#1a1a22", border: "1px solid #1e1e2a", color: "#8888a0" }}
              >
                <Plus className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Purchase price */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2 block">
              Purchase Price (optional)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8888a0] text-sm">$</span>
              <input
                type="number"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                placeholder="0.00"
                className="w-full pl-7 pr-3 py-2.5 rounded-xl text-sm text-[#f0f0f5] placeholder:text-[#4a4a60] outline-none"
                style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}
              />
            </div>
          </div>

          {/* Purchase date */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2 block">
              Purchase Date (optional)
            </label>
            <input
              type="date"
              value={purchaseDate}
              onChange={(e) => setPurchaseDate(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl text-sm text-[#f0f0f5] outline-none"
              style={{ background: "#1a1a22", border: "1px solid #1e1e2a", colorScheme: "dark" }}
            />
          </div>

          {/* Acquired from */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2 block">
              Acquired From (optional)
            </label>
            <input
              type="text"
              value={acquiredFrom}
              onChange={(e) => setAcquiredFrom(e.target.value)}
              placeholder="e.g. eBay, coin fair, inheritance..."
              className="w-full px-3 py-2.5 rounded-xl text-sm text-[#f0f0f5] placeholder:text-[#4a4a60] outline-none"
              style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}
            />
          </div>

          {/* Notes */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2 block">
              Notes (optional)
            </label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any personal notes about this item..."
              rows={2}
              className="resize-none text-sm text-[#f0f0f5] placeholder:text-[#4a4a60]"
              style={{ background: "#1a1a22", border: "1px solid #1e1e2a" }}
            />
          </div>

          {/* Submit */}
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => onOpenChange(false)}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors"
              style={{ background: "#1a1a22", border: "1px solid #1e1e2a", color: "#8888a0" }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all"
              style={{ background: "#d4af37", color: "#0a0a0f" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#e8c84a"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#d4af37"; }}
            >
              {isEdit ? "Save Changes" : "Add to Collection"}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
