"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Flame, Play, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatImdbRating } from "@/shared/helpers/format";
import { Badge } from "@/shared/ui/badge";
import type { AnimeItem } from "@/types/anime";

interface HeroCarouselProps {
  items: AnimeItem[];
}

export function HeroCarousel({ items }: HeroCarouselProps) {
  const t = useTranslations("sections");
  const tBrand = useTranslations("brand");
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) {
    return null;
  }

  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  const prevItem = items[prevIndex];
  const currentItem = items[activeIndex];
  const nextItem = items[nextIndex];

  return (
    <section className="relative mx-auto mt-2 max-w-[1440px] px-4 sm:px-8">
      <div className="mb-5 flex items-center justify-center gap-2.5">
        <Flame className="h-6 w-6 fill-orange-500 text-orange-500" />
        <h2 className="text-xl font-bold tracking-wide text-[var(--text-primary)] sm:text-2xl">
          {t("new_releases")}
        </h2>
        <Flame className="h-6 w-6 fill-orange-500 text-orange-500" />
      </div>

      <div className="only-dark pointer-events-none absolute left-8 top-14 hidden select-none text-2xl font-black tracking-wider text-white/90 xl:block">
        {tBrand("logo_text")}
      </div>

      <div className="relative mx-auto flex max-w-[1260px] items-center justify-center gap-5 sm:gap-7">
        {/* Left Faded Preview Card */}
        <button
          type="button"
          onClick={() => setActiveIndex(prevIndex)}
          aria-label={t("prev_slide")}
          className="group relative hidden aspect-[16/10] w-[26%] shrink-0 overflow-hidden rounded-2xl transition hover:brightness-105 md:block"
        >
          <img
            src={prevItem.poster}
            alt={prevItem.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, var(--carousel-fade) 12%, var(--carousel-fade-mid) 52%, var(--carousel-fade-edge) 100%)",
            }}
          />
        </button>

        {/* Center Main Spotlight Card */}
        <div className="relative w-full md:w-[46%]">
          <button
            type="button"
            onClick={() => setActiveIndex(prevIndex)}
            aria-label={t("prev_slide")}
            className="absolute -left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--arrow-border)] bg-[var(--arrow-bg)] text-white shadow-xl transition hover:scale-105 hover:bg-[var(--arrow-hover)] sm:-left-6 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <Link
            href={`/anime/${currentItem.slug}`}
            className="group relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] shadow-2xl"
          >
            <img
              src={currentItem.poster}
              alt={currentItem.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
              <Badge variant="light" className="px-3 py-1 text-xs">
                {currentItem.title}
              </Badge>
              <Badge variant="dark" className="text-[10px] text-amber-300">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {formatImdbRating(currentItem.imdb)}
              </Badge>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white opacity-0 shadow-2xl backdrop-blur-xs transition duration-300 group-hover:scale-110 group-hover:bg-[var(--accent-primary)] group-hover:opacity-100 sm:h-14 sm:w-14">
                <Play className="ml-0.5 h-5 w-5 fill-white sm:h-6 sm:w-6" />
              </span>
            </div>

            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium text-zinc-200 sm:text-xs">
                  {currentItem.originalTitle} · {currentItem.year}
                </p>
              </div>
              <Badge variant="default" className="shrink-0 px-3.5 py-1">
                {t("watch_now")}
              </Badge>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setActiveIndex(nextIndex)}
            aria-label={t("next_slide")}
            className="absolute -right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--arrow-border)] bg-[var(--arrow-bg)] text-white shadow-xl transition hover:scale-105 hover:bg-[var(--arrow-hover)] sm:-right-6 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Right Faded Preview Card */}
        <button
          type="button"
          onClick={() => setActiveIndex(nextIndex)}
          aria-label={t("next_slide")}
          className="group relative hidden aspect-[16/10] w-[26%] shrink-0 overflow-hidden rounded-2xl transition hover:brightness-105 md:block"
        >
          <img
            src={nextItem.poster}
            alt={nextItem.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(270deg, var(--carousel-fade) 12%, var(--carousel-fade-mid) 52%, var(--carousel-fade-edge) 100%)",
            }}
          />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-1.5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIndex
                ? "w-6 bg-[var(--accent-primary)]"
                : "w-1.5 bg-zinc-400/50 hover:bg-zinc-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
