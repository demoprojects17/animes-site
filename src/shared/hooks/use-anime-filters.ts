"use client";

import { useMemo, useState } from "react";
import type { AnimeItem, Genre, LanguageOption } from "@/types/anime";

export type NavSection = "home" | "watchlist" | "community" | "schedule";

export function useAnimeFilters(animes: AnimeItem[], watchlistIds: string[]) {
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);
  const [selectedLanguage, setSelectedLanguage] =
    useState<LanguageOption | null>(null);
  const [activeNav, setActiveNav] = useState<NavSection>("home");

  const toggleGenre = (genre: Genre) => {
    setSelectedGenres((prev) => {
      if (prev.includes(genre)) {
        return prev.filter((item) => item !== genre);
      }
      return [...prev, genre];
    });
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setSelectedLanguage(null);
    setActiveNav("home");
  };

  const hasActiveFilter =
    selectedGenres.length > 0 ||
    selectedLanguage !== null ||
    activeNav === "watchlist";

  const filteredAnimes = useMemo(() => {
    return animes.filter((anime) => {
      if (activeNav === "watchlist" && !watchlistIds.includes(anime.id)) {
        return false;
      }
      if (
        selectedGenres.length > 0 &&
        !selectedGenres.some((g) => anime.genres.includes(g))
      ) {
        return false;
      }
      if (selectedLanguage && !anime.languages.includes(selectedLanguage)) {
        return false;
      }
      return true;
    });
  }, [animes, activeNav, watchlistIds, selectedGenres, selectedLanguage]);

  return {
    selectedGenres,
    selectedLanguage,
    activeNav,
    hasActiveFilter,
    filteredAnimes,
    setActiveNav,
    setSelectedLanguage,
    toggleGenre,
    clearFilters,
  };
}
