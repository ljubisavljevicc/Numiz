"use client";

import { cn } from "@/lib/utils";
import { CONDITION_GRADES, CONDITION_SHORT_LABELS, CONDITION_LABELS } from "@/lib/constants";
import type { ConditionGrade, Currency } from "@/types";
import { formatValue } from "@/lib/formatters";

interface ConditionSelectorProps {
  currency: Currency;
  selected: ConditionGrade;
  onChange: (grade: ConditionGrade) => void;
}

export function ConditionSelector({ currency, selected, onChange }: ConditionSelectorProps) {
  const availableGrades = CONDITION_GRADES.filter(
    (g) => currency.conditionValues[g] !== undefined
  );

  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-3">
        Condition
      </div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {availableGrades.map((grade) => {
          const isSelected = selected === grade;
          const value = currency.conditionValues[grade];
          return (
            <button
              key={grade}
              onClick={() => onChange(grade)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: isSelected ? "rgba(212,175,55,0.15)" : "#1a1a22",
                border: `1px solid ${isSelected ? "rgba(212,175,55,0.5)" : "#2a2a38"}`,
                color: isSelected ? "#d4af37" : "#8888a0",
              }}
              title={`${CONDITION_LABELS[grade]} — ${value ? formatValue(value) : "N/A"}`}
            >
              {CONDITION_SHORT_LABELS[grade]}
            </button>
          );
        })}
      </div>
      {selected && (
        <div className="text-xs text-[#8888a0]">
          <span className="font-medium text-[#f0f0f5]">{CONDITION_LABELS[selected]}</span>
        </div>
      )}
    </div>
  );
}
