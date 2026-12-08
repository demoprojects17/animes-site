"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Star,
  Play,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatImdbRating } from "@/shared/helpers/format";
import { Badge } from "@/shared/ui/badge";
import type { AnimeItem } from "@/types/anime";

interface AnimeRowCarouselProps {
  title: string;
  variant: "rewatch" | "top" | "soon";
  items: AnimeItem[];
  showRating?: boolean;
  watchlistIds?: string[];
  onToggleWatchlist?: (id: string) => void;
}

function SoonBadgeIcon() {
  return (
    <span className="inline-flex flex-col items-center leading-none text-indigo-500">
      <span className="text-sm font-black">→</span>
      <span className="-mt-1 text-[8px] font-black tracking-tighter">SOON</span>
    </span>
  );
}

function RowIcon({ variant }: { variant: "rewatch" | "top" | "soon" }) {
  if (variant === "rewatch") {
    return <RefreshCw className="h-4.5 w-4.5 text-[var(--text-primary)]" />;
  }
  if (variant === "top") {
    return <Star className="h-5 w-5 fill-orange-400 text-orange-400" />;
  }
  return <SoonBadgeIcon />;
}

export function AnimeRowCarousel({
  title,
  variant,
  items,
  showRating = false,
  watchlistIds = [],
  onToggleWatchlist,
}: AnimeRowCarouselProps) {
  const t = useTranslations("sections");
  const [offset, setOffset] = useState(0);

  if (items.length === 0) {
    return null;
  }

  const visibleCount = Math.min(4, items.length);
  const visibleItems = Array.from({ length: visibleCount }, (_, i) => {
    return items[(offset + i) % items.length];
  });

  const handlePrev = () => {
    setOffset((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="relative mx-auto mt-12 max-w-[1440px] px-4 sm:px-8">
      <div className="mb-6 flex items-center justify-center gap-3">
        <RowIcon variant={variant} />
        <h2 className="text-center text-lg font-bold tracking-wide text-[var(--text-primary)] sm:text-2xl">
          {title}
        </h2>
        <RowIcon variant={variant} />
      </div>

      <div className="relative flex items-center">
        <button
          type="button"
          onClick={handlePrev}
          aria-label={`${title} — ${t("prev_slide")}`}
          className="z-20 mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--arrow-border)] bg-[var(--arrow-bg)] text-white shadow-lg transition hover:scale-105 hover:bg-[var(--arrow-hover)] sm:mr-4 sm:h-10 sm:w-10"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative flex-1 overflow-hidden">
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-4 lg:gap-5">
            {visibleItems.map((anime, index) => {
              const isLeftOuter = visibleCount === 4 && index === 0;
              const isRightOuter = visibleCount === 4 && index === 3;
              const isOuter = isLeftOuter || isRightOuter;
              const isSaved = watchlistIds.includes(anime.id);

              return (
                <div
                  key={`${anime.id}-${index}`}
                  className={`group relative aspect-[16/10] overflow-hidden rounded-2xl transition ${
                    isOuter
                      ? "border-0 bg-transparent shadow-none"
                      : "border border-[var(--border-subtle)] bg-zinc-900 shadow-md hover:border-[var(--accent-primary)]"
                  } ${index >= 2 ? "hidden md:block" : ""}`}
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

                    {isLeftOuter && (
                      <div
                        className="pointer-events-none absolute inset-0 hidden md:block"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--carousel-fade) 14%, var(--carousel-fade-mid) 48%, transparent 82%)",
                        }}
                      />
                    )}
                    {isRightOuter && (
                      <div
                        className="pointer-events-none absolute inset-0 hidden md:block"
                        style={{
                          background:
                            "linear-gradient(270deg, var(--carousel-fade) 14%, var(--carousel-fade-mid) 48%, transparent 82%)",
                        }}
                      />
                    )}

                    <div
                      className={`absolute left-3 top-3 z-10 flex max-w-[82%] flex-col items-start gap-1.5 transition ${
                        isOuter ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                      }`}
                    >
                      <Badge variant="light" className="max-w-full truncate px-3 py-1">
                        {anime.title}
                      </Badge>
                      {showRating && (
                        <Badge variant="dark" className="text-[10px]">
                          {formatImdbRating(anime.imdb)}
                        </Badge>
                      )}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition duration-200 group-hover:opacity-100">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-zinc-950/85 text-white shadow-xl">
                        <Play className="ml-0.5 h-5 w-5 fill-white" />
                      </span>
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-medium text-white/90 opacity-0 transition group-hover:opacity-100">
                      <span className="rounded-full bg-black/70 px-2 py-0.5">
                        {t("episodes_short", { count: anime.episodesCount })}
                      </span>
                      <span className="rounded-full bg-black/70 px-2 py-0.5">
                        {anime.status}
                      </span>
                    </div>
                  </Link>

                  {onToggleWatchlist && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWatchlist(anime.id);
                      }}
                      aria-label={t("add_to_watchlist")}
                      className={`absolute right-2.5 top-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition ${
                        isSaved
                          ? "bg-[var(--accent-primary)] text-white"
                          : "bg-black/60 text-zinc-200 opacity-0 hover:bg-black/85 group-hover:opacity-100"
                      }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label={`${title} — ${t("next_slide")}`}
          className="z-20 ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--arrow-border)] bg-[var(--arrow-bg)] text-white shadow-lg transition hover:scale-105 hover:bg-[var(--arrow-hover)] sm:ml-4 sm:h-10 sm:w-10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
