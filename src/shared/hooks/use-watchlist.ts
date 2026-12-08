"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "anime-site-watchlist";
const DEFAULT_WATCHLIST = ["1", "2"];

export function useWatchlist() {
  const [watchlistIds, setWatchlistIds] = useState<string[]>(DEFAULT_WATCHLIST);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setWatchlistIds(parsed);
      }
    } catch {
      // Ignore invalid local storage state
    }
  }, []);

  const toggleWatchlist = (id: string) => {
    setWatchlistIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  return { watchlistIds, toggleWatchlist };
}
