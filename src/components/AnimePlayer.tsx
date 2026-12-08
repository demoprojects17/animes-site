"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  ArrowLeft,
  Star,
  Clock,
  Film,
  Check,
  Languages,
} from "lucide-react";
import { AnimeItem, LanguageOption } from "@/data/animes";

interface AnimePlayerProps {
  anime: AnimeItem;
  related: AnimeItem[];
}

export default function AnimePlayer({ anime, related }: AnimePlayerProps) {
  const [selectedEp, setSelectedEp] = useState(anime.episodes[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(28);
  const [activeLang, setActiveLang] = useState<LanguageOption>(
    anime.languages[0]
  );
  const [quality, setQuality] = useState<"1080p" | "720p">("1080p");

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-6 sm:px-8">
      {/* Back breadcrumb */}
      <Link
        href="/"
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        მთავარ გვერდზე დაბრუნება
      </Link>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Left: Video Player + Info */}
        <div className="lg:col-span-8">
          {/* Interactive Mock Anime Player */}
          <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl">
            <img
              src={anime.poster}
              alt={anime.title}
              className={`h-full w-full object-cover transition duration-700 ${
                isPlaying ? "scale-105 brightness-75" : "brightness-60"
              }`}
            />

            {/* Top Player Header */}
            <div className="absolute left-0 right-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent p-4">
              <div>
                <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                  ეპიზოდი {selectedEp.number}
                </span>
                <h1 className="mt-1 text-sm font-bold text-white sm:text-base">
                  {anime.title} — {selectedEp.title}
                </h1>
              </div>
              <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-semibold text-zinc-200 backdrop-blur-xs">
                {activeLang} · {quality}
              </span>
            </div>

            {/* Center Play/Pause Button */}
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "პაუზა" : "ჩართვა"}
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/65 text-white shadow-2xl backdrop-blur-sm transition hover:scale-110 hover:bg-rose-600/90"
            >
              {isPlaying ? (
                <Pause className="h-7 w-7 fill-white" />
              ) : (
                <Play className="ml-1 h-7 w-7 fill-white" />
              )}
            </button>

            {/* Playing demo notice */}
            {isPlaying && (
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/75 px-4 py-1 text-[11px] text-zinc-200 backdrop-blur-md">
                დემო ფლეიერი — შემდეგ ეტაპზე მივაბამთ რეალურ ვიდეო სტრიმს (HLS / MP4)
              </div>
            )}

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-3.5 pt-8">
              {/* Scrubber */}
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                aria-label="დროის ზოლი"
                className="mb-2.5 h-1.5 w-full cursor-pointer accent-rose-500"
              />
              <div className="flex items-center justify-between text-xs text-white">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="hover:text-rose-400"
                  >
                    {isPlaying ? (
                      <Pause className="h-4.5 w-4.5" />
                    ) : (
                      <Play className="h-4.5 w-4.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    className="hover:text-rose-400"
                  >
                    {isMuted ? (
                      <VolumeX className="h-4.5 w-4.5" />
                    ) : (
                      <Volume2 className="h-4.5 w-4.5" />
                    )}
                  </button>
                  <span className="text-[11px] text-zinc-300">
                    06:42 / {selectedEp.duration}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setQuality((q) => (q === "1080p" ? "720p" : "1080p"))
                    }
                    className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-bold hover:bg-white/25"
                  >
                    {quality}
                  </button>
                  <Maximize className="h-4 w-4 text-zinc-300" />
                </div>
              </div>
            </div>
          </div>

          {/* Language / Audio Track Selector */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
              <Languages className="h-4 w-4 text-sky-400" />
              <span>გახმოვანება / სუბტიტრები:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {anime.languages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setActiveLang(lang)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeLang === lang
                      ? "bg-[#4f86c6] text-white"
                      : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:opacity-85"
                  }`}
                >
                  {activeLang === lang && <Check className="h-3 w-3" />}
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Anime Details Card */}
          <div className="mt-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                  {anime.title}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {anime.originalTitle} · სტუდია {anime.studio} · {anime.year}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-400">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  IMDB {anime.imdb.toFixed(1)}
                </span>
                <span className="rounded-full bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">
                  {anime.status}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {anime.genres.map((g) => (
                <span
                  key={g}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  {g}
                </span>
              ))}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {anime.synopsis}
            </p>
          </div>
        </div>

        {/* Right: Episodes List */}
        <div className="lg:col-span-4">
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
                <Film className="h-4.5 w-4.5 text-rose-400" />
                ეპიზოდები
              </h3>
              <span className="text-xs text-[var(--text-secondary)]">
                სულ {anime.episodesCount} სერია
              </span>
            </div>

            <div className="space-y-2.5">
              {anime.episodes.map((ep) => {
                const active = ep.number === selectedEp.number;
                return (
                  <button
                    key={ep.number}
                    type="button"
                    onClick={() => {
                      setSelectedEp(ep);
                      setIsPlaying(true);
                      setProgress(0);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                      active
                        ? "border-[#4f86c6] bg-[#4f86c6]/15 text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                          active
                            ? "bg-[#4f86c6] text-white"
                            : "bg-black/20 text-[var(--text-primary)]"
                        }`}
                      >
                        {ep.number}
                      </span>
                      <div className="truncate">
                        <p className="truncate text-xs font-semibold">
                          {ep.title}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-zinc-400">
                          <Clock className="h-2.5 w-2.5" />
                          {ep.duration}
                        </p>
                      </div>
                    </div>
                    <Play
                      className={`h-4 w-4 shrink-0 ${
                        active ? "fill-rose-400 text-rose-400" : "text-zinc-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Related Animes */}
          <div className="mt-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
            <h3 className="mb-3.5 text-sm font-bold text-[var(--text-primary)]">
              მსგავსი ანიმეები
            </h3>
            <div className="space-y-2.5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/anime/${item.slug}`}
                  className="group flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-white/5"
                >
                  <img
                    src={item.poster}
                    alt={item.title}
                    className="h-14 w-24 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[var(--text-primary)] group-hover:text-rose-400">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      IMDB {item.imdb.toFixed(1)} · {item.year}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
