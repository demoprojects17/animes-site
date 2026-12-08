"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Home,
  CheckCircle2,
  Gift,
  UserPlus,
  MapPin,
  Bell,
  User,
  Menu,
  Play,
  Languages,
  Droplet,
  LogOut,
  ChevronDown,
  X,
  Sparkles,
} from "lucide-react";
import { ANIMES, AnimeItem } from "@/data/animes";
import { useTheme } from "./ThemeProvider";

interface NavbarProps {
  activeNav?: "home" | "watchlist" | "community" | "schedule";
  onNavChange?: (nav: "home" | "watchlist" | "community" | "schedule") => void;
  watchlistIds?: string[];
}

export default function Navbar({
  activeNav = "home",
  onNavChange,
  watchlistIds = [],
}: NavbarProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [uiLang, setUiLang] = useState<"ქარ" | "ENG">("ქარ");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  const handleRandomAnime = () => {
    const random = ANIMES[Math.floor(Math.random() * ANIMES.length)];
    router.push(`/anime/${random.slug}`);
  };

  const searchResults: AnimeItem[] = searchQuery.trim()
    ? ANIMES.filter(
        (a) =>
          a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.originalTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.genres.some((g) =>
            g.toLowerCase().includes(searchQuery.toLowerCase())
          )
      ).slice(0, 4)
    : ANIMES.slice(0, 4);

  return (
    <header className="relative z-40 w-full">
      {/* Main top row */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 pt-3 sm:px-8">
        {/* Left: Stylized Figma TITLE Logo (adapts stripes & text to Dark/Light) */}
        <Link
          href="/"
          onClick={() => onNavChange?.("home")}
          className={`figma-logo-stripes group relative flex h-10 shrink-0 items-center justify-center rounded-lg border px-3.5 shadow-sm transition-transform hover:scale-[1.03] ${
            isLight ? "border-zinc-300" : "border-white/15 shadow-md"
          }`}
          aria-label="მთავარი გვერდი"
        >
          <span className="figma-logo-text text-xl font-black tracking-wider sm:text-2xl">
            TITLE
          </span>
        </Link>

        {/* Center-Left: Search Pill + Figma 4-Card Dropdown */}
        <div
          ref={searchRef}
          className="relative w-full max-w-[260px] sm:max-w-[300px] xl:max-w-[390px]"
        >
          <div className="flex items-center gap-1.5">
            <div className="relative flex flex-1 items-center">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="მოძებნე ანიმე..."
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] py-2 pl-4 pr-9 text-sm text-[var(--text-primary)] placeholder-zinc-400 outline-none transition focus:border-[var(--arrow-bg)] focus:ring-2 focus:ring-[#4f86c6]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className={`absolute right-3 ${
                    isLight
                      ? "text-zinc-400 hover:text-zinc-800"
                      : "text-zinc-400 hover:text-white"
                  }`}
                  aria-label="გასუფთავება"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen((o) => !o)}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                isLight
                  ? "text-zinc-800 hover:bg-zinc-200/70"
                  : "text-zinc-300 hover:bg-white/10 hover:text-white"
              }`}
              aria-label="ძებნა"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Figma Search Visual 4-Card Popover */}
          {searchOpen && (
            <div
              className={`absolute left-0 top-12 z-50 w-[min(92vw,420px)] rounded-2xl border p-3 shadow-2xl backdrop-blur-md ${
                isLight
                  ? "border-zinc-200 bg-white/95"
                  : "border-white/15 bg-[#36373d]/95"
              }`}
            >
              {searchResults.length > 0 ? (
                <div className="grid grid-cols-4 gap-2.5">
                  {searchResults.map((anime, idx) => (
                    <Link
                      key={anime.id}
                      href={`/anime/${anime.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className={`group relative flex flex-col overflow-hidden rounded-xl border transition hover:-translate-y-0.5 ${
                        isLight
                          ? "border-zinc-200 bg-zinc-50 hover:border-[#4f86c6]"
                          : "border-white/10 bg-zinc-900 hover:border-white/35"
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={anime.poster}
                          alt={anime.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                        />
                        <div
                          className={`absolute inset-0 flex items-center justify-center bg-black/30 transition ${
                            idx === 0
                              ? "opacity-100"
                              : "opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950/85 text-white ring-1 ring-white/30">
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                          </span>
                        </div>
                      </div>
                      <div
                        className={`truncate px-1.5 py-1.5 text-center text-[10px] font-medium ${
                          isLight
                            ? "bg-white text-zinc-900"
                            : "bg-zinc-950/90 text-zinc-100"
                        }`}
                      >
                        {anime.title}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p
                  className={`py-4 text-center text-xs ${
                    isLight ? "text-zinc-500" : "text-zinc-300"
                  }`}
                >
                  ანიმე ვერ მოიძებნა — სცადე სხვა სათაური
                </p>
              )}
            </div>
          )}
        </div>

        {/* Top-Center-Right Navigation: Pure-CSS dark/light switching (zero hydration flash) */}
        <nav
          aria-label="მთავარი ნავიგაცია"
          className="only-light hidden items-center gap-4 text-xs text-zinc-700 md:flex lg:gap-5 lg:text-[13px]"
        >
          <button
            type="button"
            onClick={() => {
              onNavChange?.("home");
              router.push("/");
            }}
            className={`whitespace-nowrap transition hover:text-black ${
              activeNav === "home"
                ? "font-bold text-black"
                : "font-medium text-zinc-600"
            }`}
          >
            მთავარი
          </button>
          <button
            type="button"
            onClick={() => {
              onNavChange?.("home");
              router.push("/");
            }}
            className="whitespace-nowrap font-medium text-zinc-600 transition hover:text-black"
          >
            ანიმეები
          </button>
          <button
            type="button"
            onClick={() => {
              onNavChange?.("watchlist");
              showToast(
                watchlistIds.length > 0
                  ? `შენახულ სიაშია ${watchlistIds.length} ანიმე`
                  : "შენახული სია ცარიელია — დაამატე ანიმეები"
              );
            }}
            className={`whitespace-nowrap transition hover:text-black ${
              activeNav === "watchlist"
                ? "font-bold text-black"
                : "font-medium text-zinc-600"
            }`}
          >
            აქამდე ნანახი
          </button>
          <button
            type="button"
            onClick={handleRandomAnime}
            className="whitespace-nowrap font-medium text-zinc-600 transition hover:text-[#4f86c6]"
          >
            საჩუქრები
          </button>
          <button
            type="button"
            onClick={() => {
              onNavChange?.("community");
              showToast("ჩვენ შესახებ გვერდი მალე დაემატება");
            }}
            className="hidden whitespace-nowrap font-medium text-zinc-600 transition hover:text-black xl:inline-block"
          >
            ჩვენ შესახებ
          </button>
          <button
            type="button"
            onClick={() => {
              onNavChange?.("schedule");
              showToast("გამოსვლის განრიგი და ლოკაცია მალე დაემატება");
            }}
            className="hidden whitespace-nowrap font-medium text-zinc-600 transition hover:text-black xl:inline-block"
          >
            ლოკაცია
          </button>
        </nav>

        <nav
          aria-label="მთავარი ნავიგაცია"
          className="only-dark -mt-3 hidden items-center rounded-b-2xl border-x border-b border-white/15 bg-[var(--bg-nav-strip)] px-2 py-2 shadow-lg md:flex lg:px-3"
        >
          <button
            type="button"
            onClick={() => {
              onNavChange?.("home");
              router.push("/");
            }}
            title="მთავარი"
            className={`flex h-7 w-9 items-center justify-center transition lg:h-8 lg:w-12 ${
              activeNav === "home"
                ? "text-white"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <Home
              className={`h-4.5 w-4.5 lg:h-5 lg:w-5 ${
                activeNav === "home" ? "fill-white" : ""
              }`}
            />
          </button>
          <span className="h-4 w-px bg-white/30" />

          <button
            type="button"
            onClick={() => {
              onNavChange?.("watchlist");
              showToast(
                watchlistIds.length > 0
                  ? `შენახულ სიაშია ${watchlistIds.length} ანიმე`
                  : "შენახული სია ცარიელია — დაამატე ანიმეები"
              );
            }}
            title="ჩემი სია / ნანახი"
            className={`relative flex h-7 w-9 items-center justify-center transition lg:h-8 lg:w-12 ${
              activeNav === "watchlist"
                ? "text-white"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <CheckCircle2 className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
            {watchlistIds.length > 0 && (
              <span className="absolute right-1 top-0 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[8px] font-bold text-white lg:right-2 lg:h-4 lg:min-w-4 lg:text-[9px]">
                {watchlistIds.length}
              </span>
            )}
          </button>
          <span className="h-4 w-px bg-white/30" />

          <button
            type="button"
            onClick={handleRandomAnime}
            title="შემთხვევითი ანიმე"
            className="flex h-7 w-9 items-center justify-center text-zinc-300 transition hover:text-amber-300 lg:h-8 lg:w-12"
          >
            <Gift className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
          </button>
          <span className="h-4 w-px bg-white/30" />

          <button
            type="button"
            onClick={() => {
              onNavChange?.("community");
              showToast("მეგობრების და კომენტარების სექცია მალე დაემატება");
            }}
            title="მეგობრები"
            className="flex h-7 w-9 items-center justify-center text-zinc-300 transition hover:text-white lg:h-8 lg:w-12"
          >
            <UserPlus className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
          </button>
          <span className="h-4 w-px bg-white/30" />

          <button
            type="button"
            onClick={() => {
              onNavChange?.("schedule");
              showToast("ახალი ეპიზოდების კალენდარი მალე დაემატება");
            }}
            title="გამოსვლის განრიგი"
            className="flex h-7 w-9 items-center justify-center text-zinc-300 transition hover:text-white lg:h-8 lg:w-12"
          >
            <MapPin className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
          </button>
        </nav>

        {/* Right: Notifications (9+), Profile Striped Menu, Hamburger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((o) => !o);
                setProfileOpen(false);
              }}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full transition ${
                isLight
                  ? "text-zinc-900 hover:bg-zinc-200/70"
                  : "text-zinc-200 hover:bg-white/10"
              }`}
              aria-label="შეტყობინებები"
            >
              <Bell className="h-5 w-5" />
              <span
                className="absolute -right-0.5 top-0 rounded-full px-1 text-[8px] font-bold leading-3.5 text-white shadow"
                style={{ backgroundColor: "var(--badge-notif-bg)" }}
              >
                9+
              </span>
            </button>

            {notifOpen && (
              <div
                className={`absolute right-0 top-11 z-50 w-72 rounded-xl border p-3 shadow-2xl backdrop-blur-md ${
                  isLight
                    ? "border-zinc-200 bg-white/95 text-zinc-900"
                    : "border-white/15 bg-[#232329]/95 text-white"
                }`}
              >
                <div
                  className={`mb-2 flex items-center justify-between border-b pb-2 ${
                    isLight ? "border-zinc-200" : "border-white/10"
                  }`}
                >
                  <span className="text-xs font-semibold">შეტყობინებები</span>
                  <span
                    className={`text-[10px] font-semibold ${
                      isLight ? "text-[#4f86c6]" : "text-rose-400"
                    }`}
                  >
                    3 ახალი
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <Link
                    href="/anime/solo-leveling"
                    onClick={() => setNotifOpen(false)}
                    className={`block rounded-lg p-2 transition ${
                      isLight
                        ? "bg-zinc-100 hover:bg-zinc-200/70"
                        : "bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <p className="font-semibold">სოლო ლეველინგი — ეპიზოდი 12</p>
                    <p
                      className={`text-[11px] ${
                        isLight ? "text-zinc-500" : "text-zinc-400"
                      }`}
                    >
                      ქართული გახმოვანება უკვე ხელმისაწვდომია
                    </p>
                  </Link>
                  <Link
                    href="/anime/demon-slayer"
                    onClick={() => setNotifOpen(false)}
                    className={`block rounded-lg p-2 transition ${
                      isLight
                        ? "bg-zinc-100 hover:bg-zinc-200/70"
                        : "bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <p className="font-semibold">
                      დემონების მკვლელი — ახალი სეზონი
                    </p>
                    <p
                      className={`text-[11px] ${
                        isLight ? "text-zinc-500" : "text-zinc-400"
                      }`}
                    >
                      დაემატა HD 1080p ხარისხში
                    </p>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Profile Button + Figma Diagonal-Striped Dropdown */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((o) => !o);
                setNotifOpen(false);
              }}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                isLight
                  ? "text-zinc-900 hover:bg-zinc-200/70"
                  : "text-zinc-200 hover:bg-white/10"
              }`}
              aria-label="მომხმარებლის მენიუ"
            >
              <User className="h-5 w-5" />
            </button>

            {profileOpen && (
              <div
                className={`figma-stripes-menu absolute right-0 top-11 z-50 w-56 overflow-hidden rounded-xl border p-3 shadow-2xl ${
                  isLight
                    ? "border-zinc-300 text-zinc-900"
                    : "border-white/20 text-white"
                }`}
              >
                <div className="mb-2.5 text-sm font-bold tracking-wide">
                  user name
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    showToast("პროფილის გვერდი მზადდება შემდეგ ეტაპზე");
                  }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition ${
                    isLight
                      ? "text-zinc-800 hover:bg-black/5"
                      : "text-zinc-100 hover:bg-black/35"
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  <span>პროფილზე გადასვლა</span>
                </button>

                <div
                  className={`my-2 h-px ${
                    isLight ? "bg-zinc-300" : "bg-white/25"
                  }`}
                />

                {/* Language switcher row */}
                <button
                  type="button"
                  onClick={() =>
                    setUiLang((l) => (l === "ქარ" ? "ENG" : "ქარ"))
                  }
                  className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs transition ${
                    isLight
                      ? "text-zinc-800 hover:bg-black/5"
                      : "text-zinc-100 hover:bg-black/35"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Languages className="h-3.5 w-3.5" />
                    <span>ენა</span>
                  </span>
                  <span
                    className={`flex items-center gap-1 text-[11px] ${
                      isLight ? "text-zinc-600" : "text-zinc-200"
                    }`}
                  >
                    {uiLang}
                    <ChevronDown className="h-3 w-3" />
                  </span>
                </button>

                {/* Theme switcher row */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs transition ${
                    isLight
                      ? "text-zinc-800 hover:bg-black/5"
                      : "text-zinc-100 hover:bg-black/35"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Droplet className="h-3.5 w-3.5" />
                    <span>თემა</span>
                  </span>
                  <span
                    className={`flex items-center gap-1 text-[11px] font-medium ${
                      isLight ? "text-zinc-600" : "text-zinc-200"
                    }`}
                  >
                    {isLight ? "ნათელი" : "ბნელი"}
                    <ChevronDown className="h-3 w-3" />
                  </span>
                </button>

                <div
                  className={`my-2 h-px ${
                    isLight ? "bg-zinc-300" : "bg-white/25"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    showToast("სისტემიდან გასვლა (დემო რეჟიმი)");
                  }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                    isLight
                      ? "text-red-500 hover:bg-red-50"
                      : "text-red-400 hover:bg-black/35 hover:text-red-300"
                  }`}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>გასვლა</span>
                </button>
              </div>
            )}
          </div>

          {/* Hamburger button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
              isLight
                ? "text-zinc-900 hover:bg-zinc-200/70"
                : "text-zinc-200 hover:bg-white/10"
            }`}
            aria-label="მენიუ"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile / Quick Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div
            className={`flex h-full w-72 flex-col border-l p-5 shadow-2xl ${
              isLight
                ? "border-zinc-200 bg-white text-zinc-900"
                : "border-white/15 bg-[#1c1c21] text-white"
            }`}
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="figma-logo-text text-lg font-black tracking-wider">
                TITLE ANIME
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className={`rounded-lg p-1.5 ${
                  isLight
                    ? "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                    : "text-zinc-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <Link
                href="/"
                onClick={() => {
                  onNavChange?.("home");
                  setDrawerOpen(false);
                }}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-medium ${
                  isLight ? "bg-zinc-100 text-zinc-900" : "bg-white/10"
                }`}
              >
                <Home className="h-4 w-4" />
                მთავარი
              </Link>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  handleRandomAnime();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 ${
                  isLight
                    ? "text-zinc-700 hover:bg-zinc-100"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Sparkles className="h-4 w-4 text-amber-500" />
                შემთხვევითი ანიმე
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  setDrawerOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 ${
                  isLight
                    ? "text-zinc-700 hover:bg-zinc-100"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Droplet className="h-4 w-4 text-[#4f86c6]" />
                თემა: {isLight ? "ნათელი" : "ბნელი"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast feedback */}
      {toastMsg && (
        <div
          className={`fixed bottom-5 right-5 z-50 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-2xl backdrop-blur-md ${
            isLight
              ? "border-zinc-200 bg-zinc-900 text-white"
              : "border-white/15 bg-zinc-900/95 text-white"
          }`}
        >
          {toastMsg}
        </div>
      )}
    </header>
  );
}
