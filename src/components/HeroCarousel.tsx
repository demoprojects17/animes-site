"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Flame, Play, Star } from "lucide-react";
import { AnimeItem } from "@/data/animes";
import { useTheme } from "./ThemeProvider";

interface HeroCarouselProps {
  items: AnimeItem[];
}

export default function HeroCarousel({ items }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { theme } = useTheme();
  const isLight = theme === "light";

  if (items.length === 0) return null;

  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  const prevItem = items[prevIndex];
  const currentItem = items[activeIndex];
  const nextItem = items[nextIndex];

  const goPrev = () => setActiveIndex(prevIndex);
  const goNext = () => setActiveIndex(nextIndex);

  return (
    <section className="relative mx-auto mt-2 max-w-[1440px] px-4 sm:px-8">
      {/* Section Header matching Figma: 🔥 ახალი 🔥 */}
      <div className="mb-5 flex items-center justify-center gap-2.5">
        <Flame className="h-6 w-6 fill-orange-500 text-orange-500" />
        <h2 className="text-xl font-bold tracking-wide text-[var(--text-primary)] sm:text-2xl">
          ახალი
        </h2>
        <Flame className="h-6 w-6 fill-orange-500 text-orange-500" />
      </div>

      {/* Left subtle TITLE watermark (Dark Mode Figma only) */}
      <div className="only-dark pointer-events-none absolute left-8 top-14 hidden select-none text-2xl font-black tracking-wider text-white/90 xl:block">
        TITLE
      </div>

      {/* 3-Card Spotlight Stage */}
      <div className="relative mx-auto flex max-w-[1260px] items-center justify-center gap-5 sm:gap-7">
        {/* Left Faded Preview Card */}
        <button
          type="button"
          onClick={goPrev}
          aria-label={`წინა: ${prevItem.title}`}
          className={`group relative hidden aspect-[16/10] w-[26%] shrink-0 overflow-hidden rounded-2xl transition hover:brightness-105 md:block ${
            isLight ? "border-0" : "border border-white/10"
          }`}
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
          {/* Left Circular Nav Button on edge of center card */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="წინა სლაიდი"
            className="absolute -left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--arrow-border)] bg-[var(--arrow-bg)] text-white shadow-xl transition hover:scale-105 hover:bg-[var(--arrow-hover)] sm:-left-6 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <Link
            href={`/anime/${currentItem.slug}`}
            className={`group relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border shadow-2xl ${
              isLight ? "border-zinc-200" : "border-white/15"
            }`}
          >
            <img
              src={currentItem.poster}
              alt={currentItem.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            {/* Top badges */}
            <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
              <span className="rounded-full bg-zinc-200/90 px-3 py-1 text-xs font-bold text-zinc-950 shadow backdrop-blur-xs">
                {currentItem.title}
              </span>
              <span className="flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/85 px-2.5 py-1 text-[10px] font-bold text-amber-300">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                IMDB {currentItem.imdb.toFixed(1)}
              </span>
            </div>

            {/* Hover Play Circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white opacity-0 shadow-2xl backdrop-blur-xs transition duration-300 group-hover:scale-110 group-hover:opacity-100 sm:h-14 sm:w-14 ${
                  isLight ? "group-hover:bg-[#4f86c6]" : "group-hover:bg-rose-600/90"
                }`}
              >
                <Play className="ml-0.5 h-5 w-5 fill-white sm:h-6 sm:w-6" />
              </span>
            </div>

            {/* Bottom metadata strip — single clean row */}
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium text-zinc-200 sm:text-xs">
                  {currentItem.originalTitle} · {currentItem.year}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-3.5 py-1 text-[11px] font-semibold text-white shadow transition ${
                  isLight
                    ? "bg-[#4f86c6] group-hover:bg-[#3d72b3]"
                    : "bg-rose-600/90 group-hover:bg-rose-500"
                }`}
              >
                უყურე
              </span>
            </div>
          </Link>

          {/* Right Circular Nav Button on edge of center card */}
          <button
            type="button"
            onClick={goNext}
            aria-label="შემდეგი სლაიდი"
            className="absolute -right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--arrow-border)] bg-[var(--arrow-bg)] text-white shadow-xl transition hover:scale-105 hover:bg-[var(--arrow-hover)] sm:-right-6 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Right Faded Preview Card */}
        <button
          type="button"
          onClick={goNext}
          aria-label={`შემდეგი: ${nextItem.title}`}
          className={`group relative hidden aspect-[16/10] w-[26%] shrink-0 overflow-hidden rounded-2xl transition hover:brightness-105 md:block ${
            isLight ? "border-0" : "border border-white/10"
          }`}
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

      {/* Minimal dot indicators */}
      <div className="mt-4 flex items-center justify-center gap-1.5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`სლაიდი ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIndex
                ? isLight
                  ? "w-6 bg-[#4f86c6]"
                  : "w-6 bg-white"
                : isLight
                ? "w-1.5 bg-zinc-300 hover:bg-zinc-400"
                : "w-1.5 bg-zinc-500/60 hover:bg-zinc-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
