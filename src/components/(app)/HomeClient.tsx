"use client";

import React, { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Play, Star, BookmarkCheck, Bookmark } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Navbar } from "./Navbar";
import { FilterBar } from "./FilterBar";
import { HeroCarousel } from "./HeroCarousel";
import { AnimeRowCarousel } from "./AnimeRowCarousel";
import { useWatchlist } from "@/shared/hooks/use-watchlist";
import { useAnimeFilters } from "@/shared/hooks/use-anime-filters";
import { formatImdbRating } from "@/shared/helpers/format";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import type { AnimeItem } from "@/types/anime";
import type { AuthUser } from "@/types/auth";

interface HomeClientProps {
  user: AuthUser | null;
  animes: AnimeItem[];
}

export function HomeClient({ user, animes }: HomeClientProps) {
  const tSections = useTranslations("sections");
  const tFilters = useTranslations("filters");

  const { watchlistIds, toggleWatchlist } = useWatchlist();
  const {
    selectedGenres,
    selectedLanguage,
    activeNav,
    hasActiveFilter,
    filteredAnimes,
    setActiveNav,
    setSelectedLanguage,
    toggleGenre,
    clearFilters,
  } = useAnimeFilters(animes, watchlistIds);

  const newAnimes = useMemo(
    () => animes.filter((a) => a.category.includes("new")),
    [animes]
  );
  const rewatchAnimes = useMemo(
    () => animes.filter((a) => a.category.includes("rewatch")),
    [animes]
  );
  const topAnimes = useMemo(
    () =>
      animes
        .filter((a) => a.category.includes("top"))
        .sort((a, b) => b.imdb - a.imdb),
    [animes]
  );
  const soonAnimes = useMemo(
    () => animes.filter((a) => a.category.includes("soon")),
    [animes]
  );

  return (
    <div className="pb-6">
      <Navbar
        user={user}
        activeNav={activeNav}
        onNavChange={setActiveNav}
        watchlistIds={watchlistIds}
      />

      <FilterBar
        selectedGenres={selectedGenres}
        onToggleGenre={toggleGenre}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={setSelectedLanguage}
        onClearAll={clearFilters}
      />

      <main>
        {hasActiveFilter ? (
          <section className="mx-auto mt-8 max-w-[1440px] px-4 sm:px-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {activeNav === "watchlist"
                  ? tFilters("saved_heading", { count: filteredAnimes.length })
                  : tFilters("filtered_heading", {
                      count: filteredAnimes.length,
                    })}
              </h2>
              <Button variant="outline" size="sm" onClick={clearFilters}>
                {tFilters("show_all")}
              </Button>
            </div>

            {filteredAnimes.length === 0 ? (
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 text-center">
                <p className="text-sm text-[var(--text-secondary)]">
                  {tFilters("empty_results")}
                </p>
                <Button size="sm" className="mt-4" onClick={clearFilters}>
                  {tFilters("clear_all")}
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filteredAnimes.map((anime) => {
                  const isSaved = watchlistIds.includes(anime.id);
                  return (
                    <div
                      key={anime.id}
                      className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-zinc-900 shadow-lg transition hover:border-[var(--accent-primary)]"
                    >
                      <Link
                        href={`/anime/${anime.slug}`}
                        className="block h-full w-full"
                      >
                        <img
                          src={anime.poster}
                          alt={anime.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute left-3 top-3 flex max-w-[82%] flex-col items-start gap-1.5">
                          <Badge variant="light" className="max-w-full truncate px-3 py-1">
                            {anime.title}
                          </Badge>
                          <Badge variant="dark" className="text-[10px]">
                            <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                            {formatImdbRating(anime.imdb)}
                          </Badge>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition group-hover:opacity-100">
                          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-zinc-950/85 text-white">
                            <Play className="ml-0.5 h-5 w-5 fill-white" />
                          </span>
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWatchlist(anime.id)}
                        aria-label={tSections("add_to_watchlist")}
                        className={`absolute right-2.5 top-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 ${
                          isSaved
                            ? "bg-[var(--accent-primary)] text-white"
                            : "bg-black/60 text-zinc-200"
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Bookmark className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <>
            <HeroCarousel items={newAnimes} />

            <AnimeRowCarousel
              title={tSections("rewatch")}
              variant="rewatch"
              items={rewatchAnimes}
              showRating={false}
              watchlistIds={watchlistIds}
              onToggleWatchlist={toggleWatchlist}
            />

            <AnimeRowCarousel
              title={tSections("top_rated")}
              variant="top"
              items={topAnimes}
              showRating={true}
              watchlistIds={watchlistIds}
              onToggleWatchlist={toggleWatchlist}
            />

            <AnimeRowCarousel
              title={tSections("coming_soon")}
              variant="soon"
              items={soonAnimes}
              showRating={true}
              watchlistIds={watchlistIds}
              onToggleWatchlist={toggleWatchlist}
            />
          </>
        )}
      </main>
    </div>
  );
}
