"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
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
  LogIn,
  LogOut,
  ChevronDown,
  X,
  Sparkles,
} from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { ANIMES } from "@/data/animes";
import { useTheme } from "@/components/ThemeProvider";
import { useAuthActions } from "@/shared/hooks/use-auth-actions";
import { normalizeSearchText } from "@/shared/helpers/format";
import { Button } from "@/shared/ui/button";
import type { NavSection } from "@/shared/hooks/use-anime-filters";
import type { AnimeItem } from "@/types/anime";
import type { AuthUser } from "@/types/auth";
import type { AppLocale } from "@/i18n/routing";

interface NavbarProps {
  user: AuthUser | null;
  activeNav?: NavSection;
  onNavChange?: (nav: NavSection) => void;
  watchlistIds?: string[];
}

function CollapseUpIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 13.5L12 7.5L18 13.5" />
      <line x1="6" y1="17.5" x2="18" y2="17.5" />
    </svg>
  );
}

export function Navbar({
  user,
  activeNav = "home",
  onNavChange,
  watchlistIds = [],
}: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale() as AppLocale;
  const tNav = useTranslations("nav");
  const tBrand = useTranslations("brand");
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuthActions();
  const isLight = theme === "light";

  const [navExpanded, setNavExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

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

  const handleLocaleToggle = () => {
    const nextLocale: AppLocale = locale === "ka" ? "en" : "ka";
    router.replace(pathname, { locale: nextLocale });
  };

  const handleRandomAnime = () => {
    const random = ANIMES[Math.floor(Math.random() * ANIMES.length)];
    router.push(`/anime/${random.slug}`);
  };

  const handleWatchlistNav = () => {
    onNavChange?.("watchlist");
    if (watchlistIds.length > 0) {
      toast.info(tNav("watchlist_count", { count: watchlistIds.length }));
      return;
    }
    toast.info(tNav("watchlist_empty"));
  };

  const normalizedQuery = normalizeSearchText(searchQuery);
  const searchResults: AnimeItem[] = normalizedQuery
    ? ANIMES.filter(
        (anime) =>
          normalizeSearchText(anime.title).includes(normalizedQuery) ||
          normalizeSearchText(anime.originalTitle).includes(normalizedQuery) ||
          anime.genres.some((g) =>
            normalizeSearchText(g).includes(normalizedQuery)
          )
      ).slice(0, 4)
    : ANIMES.slice(0, 4);

  const dividerClass = isLight ? "h-4 w-px bg-zinc-300" : "h-4 w-px bg-white/30";

  return (
    <header className="relative z-40 w-full">
      <div className="mx-auto flex max-w-[1440px] items-start justify-between gap-3 px-4 pt-3 sm:px-8">
        {/* Left: Stylized Figma TITLE Logo */}
        <Link
          href="/"
          onClick={() => onNavChange?.("home")}
          className="figma-logo-stripes group relative flex h-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] px-3.5 shadow-sm transition-transform hover:scale-[1.03]"
          aria-label={tNav("home")}
        >
          <span className="figma-logo-text text-xl font-black tracking-wider sm:text-2xl">
            {tBrand("logo_text")}
          </span>
        </Link>

        {/* Center-Left: Search Pill + Figma 4-Card Dropdown */}
        <div
          ref={searchRef}
          className="relative w-full max-w-[220px] pt-0.5 sm:max-w-[280px] xl:max-w-[360px]"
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
                placeholder={tNav("search_placeholder")}
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] py-2 pl-4 pr-9 text-sm text-[var(--text-primary)] placeholder-zinc-400 outline-none transition focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 text-zinc-400 hover:text-[var(--text-primary)]"
                  aria-label={tNav("clear_search")}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen((o) => !o)}
              aria-label={tNav("search_button")}
            >
              <Search className="h-4.5 w-4.5" />
            </Button>
          </div>

          {searchOpen && (
            <div className="absolute left-0 top-12 z-50 w-[min(92vw,420px)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-dropdown)] p-3 shadow-2xl backdrop-blur-md">
              {searchResults.length > 0 ? (
                <div className="grid grid-cols-4 gap-2.5">
                  {searchResults.map((anime, idx) => (
                    <Link
                      key={anime.id}
                      href={`/anime/${anime.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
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
                      <div className="truncate bg-[var(--bg-elevated)] px-1.5 py-1.5 text-center text-[10px] font-medium text-[var(--text-primary)]">
                        {anime.title}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-xs text-[var(--text-secondary)]">
                  {tNav("no_search_results")}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Center-Right: Fixed-Size Expandable/Collapsible Striped Nav Pill + Circular Toggle (≡ / ⏏) */}
        <div className="relative hidden shrink-0 flex-col items-end md:flex">
          <nav
            aria-label={tNav("home")}
            className={`figma-nav-stripes -mt-3 flex h-[46px] w-[420px] items-center rounded-b-2xl border-x border-b px-3 shadow-md lg:w-[530px] xl:w-[580px] ${
              isLight ? "border-zinc-200/90" : "border-white/15"
            }`}
          >
            {navExpanded ? (
              /* Expanded Text Mode — exact same pill width & height */
              <div className="flex h-full w-full items-center justify-between text-[11px] lg:text-[13px]">
                <button
                  type="button"
                  onClick={() => {
                    onNavChange?.("home");
                    router.push("/");
                  }}
                  className={`flex h-full flex-1 items-center justify-center whitespace-nowrap px-1 transition ${
                    activeNav === "home"
                      ? "font-bold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tNav("home")}
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={() => {
                    onNavChange?.("home");
                    router.push("/");
                  }}
                  className="flex h-full flex-1 items-center justify-center whitespace-nowrap px-1 font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  {tNav("animes")}
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={handleWatchlistNav}
                  className={`flex h-full flex-1 items-center justify-center whitespace-nowrap px-1 transition ${
                    activeNav === "watchlist"
                      ? "font-bold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tNav("watched_so_far")}
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={handleRandomAnime}
                  className="flex h-full flex-1 items-center justify-center whitespace-nowrap px-1 font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-primary)]"
                >
                  {tNav("gifts")}
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={() => toast.info(tNav("coming_soon_toast"))}
                  className="flex h-full flex-1 items-center justify-center whitespace-nowrap px-1 font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  {tNav("about_us")}
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={() => toast.info(tNav("coming_soon_toast"))}
                  className="flex h-full flex-1 items-center justify-center whitespace-nowrap px-1 font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  {tNav("location")}
                </button>
              </div>
            ) : (
              /* Collapsed Icons Mode — exact same pill width & height, evenly spaced */
              <div className="flex h-full w-full items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    onNavChange?.("home");
                    router.push("/");
                  }}
                  title={tNav("home")}
                  className={`flex h-full flex-1 items-center justify-center transition ${
                    activeNav === "home"
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Home
                    className={`h-5 w-5 ${
                      activeNav === "home" ? "fill-current" : ""
                    }`}
                  />
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={handleWatchlistNav}
                  title={tNav("watched_so_far")}
                  className={`flex h-full flex-1 items-center justify-center transition ${
                    activeNav === "watchlist"
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="relative inline-flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5" />
                    {watchlistIds.length > 0 && (
                      <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent-primary)] px-1 text-[9px] font-bold text-white">
                        {watchlistIds.length}
                      </span>
                    )}
                  </span>
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={handleRandomAnime}
                  title={tNav("random_anime")}
                  className="flex h-full flex-1 items-center justify-center text-[var(--text-secondary)] transition hover:text-[var(--accent-primary)]"
                >
                  <Gift className="h-5 w-5" />
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={() => toast.info(tNav("coming_soon_toast"))}
                  title={tNav("friends")}
                  className="flex h-full flex-1 items-center justify-center text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  <UserPlus className="h-5 w-5" />
                </button>
                <span className={dividerClass} />

                <button
                  type="button"
                  onClick={() => toast.info(tNav("coming_soon_toast"))}
                  title={tNav("release_schedule")}
                  className="flex h-full flex-1 items-center justify-center text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  <MapPin className="h-5 w-5" />
                </button>
              </div>
            )}
          </nav>

          {/* Circular Expand/Collapse Toggle Button (≡ when collapsed, ⏏ when expanded) */}
          <button
            type="button"
            onClick={() => setNavExpanded((prev) => !prev)}
            aria-label={tNav("menu")}
            aria-expanded={navExpanded}
            className="mt-2 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-md transition hover:scale-105"
          >
            {navExpanded ? (
              <CollapseUpIcon className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Right: Notifications, Profile Striped Menu, Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 pt-0.5 sm:gap-2.5">
          <div ref={notifRef} className="relative">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => {
                setNotifOpen((o) => !o);
                setProfileOpen(false);
              }}
              aria-label={tNav("notifications")}
              className="relative"
            >
              <Bell className="h-5 w-5" />
              <span
                className="absolute -right-0.5 top-0 rounded-full px-1 text-[8px] font-bold leading-3.5 text-white shadow"
                style={{ backgroundColor: "var(--badge-notif-bg)" }}
              >
                9+
              </span>
            </Button>

            {notifOpen && (
              <div className="absolute right-0 top-11 z-50 w-72 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-dropdown)] p-3 text-[var(--text-primary)] shadow-2xl backdrop-blur-md">
                <div className="mb-2 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
                  <span className="text-xs font-semibold">
                    {tNav("notifications")}
                  </span>
                  <span className="text-[10px] font-semibold text-[var(--accent-primary)]">
                    {tNav("new_notifications_count")}
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <Link
                    href="/anime/solo-leveling"
                    onClick={() => setNotifOpen(false)}
                    className="block rounded-lg bg-[var(--bg-surface)] p-2 transition hover:opacity-90"
                  >
                    <p className="font-semibold">სოლო ლეველინგი — EP 12</p>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      1080p HD
                    </p>
                  </Link>
                  <Link
                    href="/anime/demon-slayer"
                    onClick={() => setNotifOpen(false)}
                    className="block rounded-lg bg-[var(--bg-surface)] p-2 transition hover:opacity-90"
                  >
                    <p className="font-semibold">დემონების მკვლელი</p>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      1080p HD
                    </p>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div ref={profileRef} className="relative">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => {
                setProfileOpen((o) => !o);
                setNotifOpen(false);
              }}
              aria-label={tNav("profile_menu")}
            >
              <User className="h-5 w-5" />
            </Button>

            {profileOpen && (
              <div
                className={`figma-stripes-menu absolute right-0 top-11 z-50 w-56 overflow-hidden rounded-xl border p-3 shadow-2xl ${
                  isLight
                    ? "border-zinc-300 text-zinc-900"
                    : "border-white/20 text-white"
                }`}
              >
                {user ? (
                  <>
                    <div className="mb-0.5 truncate text-sm font-bold tracking-wide">
                      {user.name}
                    </div>
                    <div className="mb-2.5 truncate text-[10px] opacity-75">
                      {user.email}
                    </div>

                    <Link
                      href="/profile"
                      onClick={() => setProfileOpen(false)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition ${
                        isLight
                          ? "text-zinc-800 hover:bg-black/5"
                          : "text-zinc-100 hover:bg-black/35"
                      }`}
                    >
                      <User className="h-3.5 w-3.5" />
                      <span>{tNav("go_to_profile")}</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <div className="mb-2.5 text-sm font-bold tracking-wide">
                      {tNav("guest_label")}
                    </div>

                    <Link
                      href="/login"
                      onClick={() => setProfileOpen(false)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                        isLight
                          ? "text-zinc-900 hover:bg-black/5"
                          : "text-white hover:bg-black/35"
                      }`}
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      <span>{tNav("sign_in")}</span>
                    </Link>

                    <Link
                      href="/register"
                      onClick={() => setProfileOpen(false)}
                      className={`mt-1 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                        isLight
                          ? "text-[#4f86c6] hover:bg-black/5"
                          : "text-rose-400 hover:bg-black/35"
                      }`}
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      <span>{tNav("register")}</span>
                    </Link>
                  </>
                )}

                <div
                  className={`my-2 h-px ${
                    isLight ? "bg-zinc-300" : "bg-white/25"
                  }`}
                />

                <button
                  type="button"
                  onClick={handleLocaleToggle}
                  className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs transition ${
                    isLight
                      ? "text-zinc-800 hover:bg-black/5"
                      : "text-zinc-100 hover:bg-black/35"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Languages className="h-3.5 w-3.5" />
                    <span>{tNav("language")}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-medium">
                    {locale === "ka" ? "ქარ" : "ENG"}
                    <ChevronDown className="h-3 w-3" />
                  </span>
                </button>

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
                    <span>{tNav("theme")}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-medium">
                    {isLight ? tNav("theme_light") : tNav("theme_dark")}
                    <ChevronDown className="h-3 w-3" />
                  </span>
                </button>

                {user && (
                  <>
                    <div
                      className={`my-2 h-px ${
                        isLight ? "bg-zinc-300" : "bg-white/25"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={async () => {
                        setProfileOpen(false);
                        await logout();
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                        isLight
                          ? "text-red-500 hover:bg-red-50"
                          : "text-red-400 hover:bg-black/35 hover:text-red-300"
                      }`}
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>{tNav("sign_out")}</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile Drawer Trigger (shown only below md where top pill hides) */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setDrawerOpen(true)}
            aria-label={tNav("menu")}
            className="md:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Slide-out Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs md:hidden">
          <div className="flex h-full w-72 flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 text-[var(--text-primary)] shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <span className="figma-logo-text text-lg font-black tracking-wider">
                {tBrand("logo_text")} ANIME
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setDrawerOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="space-y-2 text-sm">
              <Link
                href="/"
                onClick={() => {
                  onNavChange?.("home");
                  setDrawerOpen(false);
                }}
                className="flex items-center gap-3 rounded-xl bg-[var(--bg-surface)] px-3.5 py-2.5 font-medium"
              >
                <Home className="h-4 w-4" />
                {tNav("home")}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  handleRandomAnime();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
              >
                <Sparkles className="h-4 w-4 text-amber-500" />
                {tNav("random_anime")}
              </button>
              <button
                type="button"
                onClick={() => {
                  handleLocaleToggle();
                  setDrawerOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
              >
                <Languages className="h-4 w-4 text-[var(--accent-primary)]" />
                {tNav("language")}: {locale === "ka" ? "ქარ" : "ENG"}
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  setDrawerOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
              >
                <Droplet className="h-4 w-4 text-[var(--accent-primary)]" />
                {tNav("theme")}: {isLight ? tNav("theme_light") : tNav("theme_dark")}
              </button>
              {user ? (
                <button
                  type="button"
                  onClick={async () => {
                    setDrawerOpen(false);
                    await logout();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 font-semibold text-red-500 hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  {tNav("sign_out")}
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                  >
                    <LogIn className="h-4 w-4 text-[var(--accent-primary)]" />
                    {tNav("sign_in")}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-semibold text-[var(--accent-primary)] hover:bg-[var(--bg-surface)]"
                  >
                    <UserPlus className="h-4 w-4" />
                    {tNav("register")}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
