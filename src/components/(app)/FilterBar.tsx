"use client";

import React, { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, X } from "lucide-react";
import { ALL_GENRES, ALL_LANGUAGES } from "@/data/animes";
import { Checkbox } from "@/shared/ui/checkbox";
import type { Genre, LanguageOption } from "@/types/anime";

interface FilterBarProps {
  selectedGenres: Genre[];
  onToggleGenre: (genre: Genre) => void;
  selectedLanguage: LanguageOption | null;
  onSelectLanguage: (lang: LanguageOption | null) => void;
  onClearAll: () => void;
}

export function FilterBar({
  selectedGenres,
  onToggleGenre,
  selectedLanguage,
  onSelectLanguage,
  onClearAll,
}: FilterBarProps) {
  const t = useTranslations("filters");
  const [genreOpen, setGenreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const genreRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (genreRef.current && !genreRef.current.contains(e.target as Node)) {
        setGenreOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const hasFilters = selectedGenres.length > 0 || selectedLanguage !== null;

  return (
    <div className="mx-auto mt-3 flex max-w-[1440px] flex-wrap items-center gap-2.5 px-4 sm:px-8 lg:pl-36">
      {/* Genre Multi-Select Dropdown (uses shadcn Checkbox) */}
      <div ref={genreRef} className="relative z-30">
        <button
          type="button"
          onClick={() => {
            setGenreOpen((o) => !o);
            setLangOpen(false);
          }}
          className={`flex items-center gap-2 rounded-full border bg-[var(--bg-pill)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition sm:text-sm ${
            selectedGenres.length > 0
              ? "border-[var(--accent-primary)]"
              : "border-[var(--border-strong)] hover:border-[var(--text-primary)]"
          }`}
        >
          <span>
            {t("genre")}
            {selectedGenres.length > 0 ? ` (${selectedGenres.length})` : ""}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              genreOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {genreOpen && (
          <div className="absolute left-0 top-11 w-44 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-dropdown)] p-2.5 text-[var(--text-primary)] shadow-2xl backdrop-blur-md">
            <div className="space-y-1">
              {ALL_GENRES.map((genre) => {
                const checked = selectedGenres.includes(genre);
                return (
                  <label
                    key={genre}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs transition hover:bg-[var(--bg-surface)]"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => onToggleGenre(genre)}
                    />
                    <span>{genre}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Language Dropdown (uses shadcn Checkbox) */}
      <div ref={langRef} className="relative z-30">
        <button
          type="button"
          onClick={() => {
            setLangOpen((o) => !o);
            setGenreOpen(false);
          }}
          className={`flex items-center gap-2 rounded-full border bg-[var(--bg-pill)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition sm:text-sm ${
            selectedLanguage
              ? "border-[var(--accent-primary)]"
              : "border-[var(--border-strong)] hover:border-[var(--text-primary)]"
          }`}
        >
          <span>{selectedLanguage ?? t("language")}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              langOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {langOpen && (
          <div className="absolute left-0 top-11 w-44 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-dropdown)] p-2.5 text-[var(--text-primary)] shadow-2xl backdrop-blur-md">
            <div className="space-y-1">
              {ALL_LANGUAGES.map((lang) => {
                const checked = selectedLanguage === lang;
                return (
                  <label
                    key={lang}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs transition hover:bg-[var(--bg-surface)]"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => {
                        onSelectLanguage(checked ? null : lang);
                        setLangOpen(false);
                      }}
                    />
                    <span>{lang}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Active Filter Chips + Clear */}
      {hasFilters && (
        <div className="flex flex-wrap items-center gap-1.5">
          {selectedGenres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onToggleGenre(g)}
              className="flex items-center gap-1 rounded-full bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition hover:opacity-80"
            >
              {g}
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={onClearAll}
            className="ml-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
          >
            {t("clear_all")}
          </button>
        </div>
      )}
    </div>
  );
}
