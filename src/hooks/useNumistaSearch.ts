"use client";

import { useState, useEffect, useRef } from "react";
import type { NumistaSearchResponse, NumistaTypeSummary } from "@/types/numista";
import { useDebounce } from "./useDebounce";

interface UseNumistaSearchOptions {
  category?: string;
  count?: number;
}

export function useNumistaSearch(query: string, options: UseNumistaSearchOptions = {}) {
  const { category = "", count = 20 } = options;
  const [results, setResults] = useState<NumistaTypeSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const debouncedQuery = useDebounce(query, 400);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      setTotal(0);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    const params = new URLSearchParams({ q: debouncedQuery, count: String(count) });
    if (category) params.set("category", category);

    fetch(`/api/numista/search?${params}`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error("API error");
        return r.json() as Promise<NumistaSearchResponse>;
      })
      .then((data) => {
        setResults(data.types ?? []);
        setTotal(data.count ?? 0);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Failed to fetch from Numista");
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [debouncedQuery, category, count]);

  return { results, total, loading, error };
}
