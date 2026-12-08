"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Play, Star, BookmarkCheck, Bookmark } from "lucide-react";
import Navbar from "./Navbar";
import FilterBar from "./FilterBar";
import HeroCarousel from "./HeroCarousel";
import AnimeRowCarousel from "./AnimeRowCarousel";
import { ANIMES, Genre, LanguageOption } from "@/data/animes";

export default function HomeClient() {
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);
  const [selectedLanguage, setSelectedLanguage] =
    useState<LanguageOption | null>(null);
  const [activeNav, setActiveNav] = useState<
    "home" | "watchlist" | "community" | "schedule"
  >("home");
  const [watchlistIds, setWatchlistIds] = useState<string[]>(["1", "2"]);

  const toggleGenre = (genre: Genre) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const toggleWatchlist = (id: string) => {
    setWatchlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
    return ANIMES.filter((anime) => {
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
  }, [selectedGenres, selectedLanguage, activeNav, watchlistIds]);

  const newAnimes = useMemo(
    () => ANIMES.filter((a) => a.category.includes("new")),
    []
  );
  const rewatchAnimes = useMemo(
    () => ANIMES.filter((a) => a.category.includes("rewatch")),
    []
  );
  const topAnimes = useMemo(
    () =>
      ANIMES.filter((a) => a.category.includes("top")).sort(
        (a, b) => b.imdb - a.imdb
      ),
    []
  );
  const soonAnimes = useMemo(
    () => ANIMES.filter((a) => a.category.includes("soon")),
    []
  );

  return (
    <div className="min-h-screen pb-20">
      <Navbar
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
                  ? `ჩემი შენახული ანიმეები (${filteredAnimes.length})`
                  : `გაფილტრული ანიმეები (${filteredAnimes.length})`}
              </h2>
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                ყველას ჩვენება
              </button>
            </div>

            {filteredAnimes.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-[var(--bg-elevated)] py-16 text-center">
                <p className="text-sm text-[var(--text-secondary)]">
                  არჩეული ფილტრით ანიმე ვერ მოიძებნა.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-full bg-rose-600 px-5 py-2 text-xs font-semibold text-white hover:bg-rose-500"
                >
                  ფილტრის გასუფთავება
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filteredAnimes.map((anime) => {
                  const isSaved = watchlistIds.includes(anime.id);
                  return (
                    <div
                      key={anime.id}
                      className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-lg transition hover:border-white/30"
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
                          <span className="truncate rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold text-zinc-900 shadow">
                            {anime.title}
                          </span>
                          <span className="flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/85 px-2.5 py-0.5 text-[10px] font-bold text-zinc-100">
                            <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                            IMDB {anime.imdb.toFixed(1)}
                          </span>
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
                        aria-label="სიაში დამატება"
                        className={`absolute right-2.5 top-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 ${
                          isSaved
                            ? "bg-rose-600 text-white"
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
              title="განმეორებით"
              variant="rewatch"
              items={rewatchAnimes}
              showRating={false}
              watchlistIds={watchlistIds}
              onToggleWatchlist={toggleWatchlist}
            />

            <AnimeRowCarousel
              title="მაღალ რეიტინგული"
              variant="top"
              items={topAnimes}
              showRating={true}
              watchlistIds={watchlistIds}
              onToggleWatchlist={toggleWatchlist}
            />

            <AnimeRowCarousel
              title="მალე დაემატება"
              variant="soon"
              items={soonAnimes}
              showRating={true}
              watchlistIds={watchlistIds}
              onToggleWatchlist={toggleWatchlist}
            />
          </>
        )}
      </main>

      <footer className="mx-auto mt-20 max-w-[1440px] border-t border-[var(--border-subtle)] px-4 pt-8 text-center text-xs text-[var(--text-secondary)] sm:px-8">
        <p>© 2026 TITLE ANIME — ანიმეების პლატფორმის პირველი Next.js მონახაზი</p>
      </footer>
    </div>
  );
}
