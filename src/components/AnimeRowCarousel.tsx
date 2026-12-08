"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Star,
  Play,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import { AnimeItem } from "@/data/animes";
import { useTheme } from "./ThemeProvider";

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

export default function AnimeRowCarousel({
  title,
  variant,
  items,
  showRating = false,
  watchlistIds = [],
  onToggleWatchlist,
}: AnimeRowCarouselProps) {
  const [offset, setOffset] = useState(0);
  const { theme } = useTheme();
  const isLight = theme === "light";

  if (items.length === 0) return null;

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

  const renderIcon = () => {
    if (variant === "rewatch") {
      return <RefreshCw className="h-4.5 w-4.5 text-[var(--text-primary)]" />;
    }
    if (variant === "top") {
      return <Star className="h-5 w-5 fill-orange-400 text-orange-400" />;
    }
    return <SoonBadgeIcon />;
  };

  return (
    <section className="relative mx-auto mt-12 max-w-[1440px] px-4 sm:px-8">
      {/* Centered Figma Section Heading */}
      <div className="mb-6 flex items-center justify-center gap-3">
        {renderIcon()}
        <h2 className="text-center text-lg font-bold tracking-wide text-[var(--text-primary)] sm:text-2xl">
          {title}
        </h2>
        {renderIcon()}
      </div>

      {/* Horizontal 4-Card Carousel with outer fade & side arrows */}
      <div className="relative flex items-center">
        {/* Left Arrow (Blue in Light Mode, Dark Slate in Dark Mode) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label={`${title} — წინა`}
          className="z-20 mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--arrow-border)] bg-[var(--arrow-bg)] text-white shadow-lg transition hover:scale-105 hover:bg-[var(--arrow-hover)] sm:mr-4 sm:h-10 sm:w-10"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Cards Row — always single horizontal row (2 on mobile, 4 on md+) */}
        <div className="relative flex-1 overflow-hidden">
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-4 lg:gap-5">
            {visibleItems.map((anime, index) => {
              const isLeftOuter = visibleCount === 4 && index === 0;
              const isRightOuter = visibleCount === 4 && index === 3;
              const isSaved = watchlistIds.includes(anime.id);

              return (
                <div
                  key={`${anime.id}-${index}`}
                  className={`group relative aspect-[16/10] overflow-hidden rounded-2xl transition ${
                    isLeftOuter || isRightOuter
                      ? "border-0 bg-transparent shadow-none"
                      : isLight
                      ? "border border-zinc-200/80 bg-zinc-900 shadow-md hover:border-[#4f86c6]"
                      : "border border-white/10 bg-zinc-900 shadow-md hover:border-white/30"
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

                    {/* Figma outer-card soft fade masks (silky white in Light Mode, dark in Dark Mode) */}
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

                    {/* Top-Left Title Pill + Optional IMDB Pill (exact Figma placement) */}
                    {!isLeftOuter && !isRightOuter ? (
                      <div className="absolute left-3 top-3 z-10 flex max-w-[82%] flex-col items-start gap-1.5">
                        <span className="truncate rounded-full bg-zinc-200/90 px-3 py-1 text-[11px] font-bold text-zinc-900 shadow backdrop-blur-xs">
                          {anime.title}
                        </span>
                        {showRating && (
                          <span className="rounded-full border border-white/15 bg-zinc-950/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-zinc-100 shadow">
                            IMDB {anime.imdb.toFixed(1)}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="absolute left-3 top-3 z-10 flex max-w-[82%] flex-col items-start gap-1.5 opacity-0 transition group-hover:opacity-100 md:opacity-0">
                        <span className="truncate rounded-full bg-zinc-200/90 px-3 py-1 text-[11px] font-bold text-zinc-900 shadow backdrop-blur-xs">
                          {anime.title}
                        </span>
                        {showRating && (
                          <span className="rounded-full border border-white/15 bg-zinc-950/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-zinc-100 shadow">
                            IMDB {anime.imdb.toFixed(1)}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Hover Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition duration-200 group-hover:opacity-100">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-zinc-950/85 text-white shadow-xl">
                        <Play className="ml-0.5 h-5 w-5 fill-white" />
                      </span>
                    </div>

                    {/* Bottom episode count pill on hover */}
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-medium text-white/90 opacity-0 transition group-hover:opacity-100">
                      <span className="rounded-full bg-black/70 px-2 py-0.5">
                        {anime.episodesCount} სერია
                      </span>
                      <span className="rounded-full bg-black/70 px-2 py-0.5">
                        {anime.status}
                      </span>
                    </div>
                  </Link>

                  {/* Watchlist quick button */}
                  {onToggleWatchlist && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWatchlist(anime.id);
                      }}
                      aria-label="სიაში დამატება"
                      className={`absolute right-2.5 top-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition ${
                        isSaved
                          ? isLight
                            ? "bg-[#4f86c6] text-white"
                            : "bg-rose-600 text-white"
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

        {/* Right Arrow (Blue in Light Mode, Dark Slate in Dark Mode) */}
        <button
          type="button"
          onClick={handleNext}
          aria-label={`${title} — შემდეგი`}
          className="z-20 ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--arrow-border)] bg-[var(--arrow-bg)] text-white shadow-lg transition hover:scale-105 hover:bg-[var(--arrow-hover)] sm:ml-4 sm:h-10 sm:w-10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
