"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, X } from "lucide-react";
import {
  ALL_GENRES,
  ALL_LANGUAGES,
  Genre,
  LanguageOption,
} from "@/data/animes";
import { useTheme } from "./ThemeProvider";

interface FilterBarProps {
  selectedGenres: Genre[];
  onToggleGenre: (genre: Genre) => void;
  selectedLanguage: LanguageOption | null;
  onSelectLanguage: (lang: LanguageOption | null) => void;
  onClearAll: () => void;
}

export default function FilterBar({
  selectedGenres,
  onToggleGenre,
  selectedLanguage,
  onSelectLanguage,
  onClearAll,
}: FilterBarProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";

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
      {/* Genre Multi-Select Dropdown matching Figma (Dark & Light) */}
      <div ref={genreRef} className="relative z-30">
        <button
          type="button"
          onClick={() => {
            setGenreOpen((o) => !o);
            setLangOpen(false);
          }}
          className={`flex items-center gap-2 rounded-full border bg-[var(--bg-pill)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition sm:text-sm ${
            selectedGenres.length > 0
              ? "border-[#4f86c6]"
              : "border-[var(--border-strong)] hover:border-[var(--text-primary)]"
          }`}
        >
          <span>
            ჟანრი
            {selectedGenres.length > 0 ? ` (${selectedGenres.length})` : ""}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              genreOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {genreOpen && (
          <div
            className={`absolute left-0 top-11 w-44 rounded-2xl border p-2.5 shadow-2xl backdrop-blur-md ${
              isLight
                ? "border-zinc-200 bg-white/97 text-zinc-900"
                : "border-white/15 bg-[#323338]/95 text-zinc-100"
            }`}
          >
            <div className="space-y-1">
              {ALL_GENRES.map((genre) => {
                const checked = selectedGenres.includes(genre);
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => onToggleGenre(genre)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs transition ${
                      isLight ? "hover:bg-zinc-100" : "hover:bg-white/10"
                    }`}
                  >
                    <span
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded border transition"
                      style={{
                        backgroundColor: checked
                          ? "var(--checkbox-active-bg)"
                          : "transparent",
                        borderColor: checked
                          ? "var(--checkbox-active-bg)"
                          : isLight
                          ? "#a1a1aa"
                          : "#a1a1aa",
                        color: checked ? "var(--checkbox-active-fg)" : "inherit",
                      }}
                    >
                      {checked && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span>{genre}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Language Dropdown matching Figma (white card with blue checkboxes in Light Mode!) */}
      <div ref={langRef} className="relative z-30">
        <button
          type="button"
          onClick={() => {
            setLangOpen((o) => !o);
            setGenreOpen(false);
          }}
          className={`flex items-center gap-2 rounded-full border bg-[var(--bg-pill)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition sm:text-sm ${
            selectedLanguage
              ? "border-[#4f86c6]"
              : "border-[var(--border-strong)] hover:border-[var(--text-primary)]"
          }`}
        >
          <span>{selectedLanguage ?? "ენა"}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              langOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {langOpen && (
          <div
            className={`absolute left-0 top-11 w-44 rounded-2xl border p-2.5 shadow-2xl backdrop-blur-md ${
              isLight
                ? "border-zinc-200 bg-white/97 text-zinc-900"
                : "border-white/15 bg-[#323338]/95 text-zinc-100"
            }`}
          >
            <div className="space-y-1">
              {ALL_LANGUAGES.map((lang) => {
                const checked = selectedLanguage === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      onSelectLanguage(checked ? null : lang);
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs transition ${
                      isLight ? "hover:bg-zinc-100" : "hover:bg-white/10"
                    }`}
                  >
                    <span
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded border transition"
                      style={{
                        backgroundColor: checked
                          ? "var(--checkbox-active-bg)"
                          : "transparent",
                        borderColor: checked
                          ? "var(--checkbox-active-bg)"
                          : "#a1a1aa",
                        color: checked ? "var(--checkbox-active-fg)" : "inherit",
                      }}
                    >
                      {checked && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span>{lang}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Active filter pills + reset */}
      {hasFilters && (
        <div className="flex flex-wrap items-center gap-1.5">
          {selectedGenres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onToggleGenre(g)}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                isLight
                  ? "bg-[#4f86c6]/15 text-[#2d5d99] hover:bg-[#4f86c6]/25"
                  : "bg-white/10 text-zinc-200 hover:bg-white/20"
              }`}
            >
              {g}
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={onClearAll}
            className={`ml-1 text-xs font-semibold ${
              isLight
                ? "text-[#4f86c6] hover:text-[#3668a6]"
                : "text-rose-400 hover:text-rose-300"
            }`}
          >
            გასუფთავება
          </button>
        </div>
      )}
    </div>
  );
}
