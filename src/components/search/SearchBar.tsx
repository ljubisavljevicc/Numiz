"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  defaultValue?: string;
  onSearch?: (query: string) => void;
  size?: "default" | "hero";
  className?: string;
  autoFocus?: boolean;
}

export function SearchBar({
  defaultValue = "",
  onSearch,
  size = "default",
  className,
  autoFocus = false,
}: SearchBarProps) {
  const [value, setValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && value.trim()) {
      if (onSearch) {
        onSearch(value);
      } else {
        router.push(`/search?q=${encodeURIComponent(value.trim())}`);
      }
    }
    if (e.key === "Escape") {
      setValue("");
      onSearch?.("");
      inputRef.current?.blur();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onSearch?.(e.target.value);
  };

  const clear = () => {
    setValue("");
    onSearch?.("");
    inputRef.current?.focus();
  };

  return (
    <div
      className={cn(
        "relative flex items-center w-full transition-all duration-200",
        size === "hero" ? "rounded-2xl" : "rounded-xl",
        className
      )}
      style={{
        background: "#141419",
        border: `1px solid ${focused ? "#d4af3760" : "#1e1e2a"}`,
        boxShadow: focused
          ? "0 0 0 3px rgba(212,175,55,0.08)"
          : undefined,
      }}
    >
      <Search
        className={cn(
          "absolute left-4 pointer-events-none flex-shrink-0 transition-colors",
          size === "hero" ? "size-5" : "size-4",
          focused ? "text-[#d4af37]" : "text-[#8888a0]"
        )}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search coins, banknotes, countries..."
        autoFocus={autoFocus}
        className={cn(
          "w-full bg-transparent text-[#f0f0f5] placeholder:text-[#8888a0] outline-none font-medium",
          size === "hero"
            ? "pl-13 pr-14 py-4 text-base rounded-2xl"
            : "pl-11 pr-11 py-3 text-sm rounded-xl"
        )}
      />

      {/* Clear or ⌘K hint */}
      <div className="absolute right-4 flex items-center">
        {value ? (
          <button
            onClick={clear}
            className="text-[#8888a0] hover:text-[#f0f0f5] transition-colors"
          >
            <X className={size === "hero" ? "size-4.5" : "size-3.5"} />
          </button>
        ) : (
          !focused && (
            <kbd
              className="hidden sm:flex items-center gap-0.5 text-[10px] font-medium text-[#4a4a60] px-1.5 py-0.5 rounded-md"
              style={{ background: "#1e1e2a", border: "1px solid #2a2a38" }}
            >
              ⌘K
            </kbd>
          )
        )}
      </div>
    </div>
  );
}
