"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Moon, Sun } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useTheme } from "@/components/ThemeProvider";
import { Button } from "@/shared/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import type { AppLocale } from "@/i18n/routing";

interface AuthLayoutShellProps {
  children: React.ReactNode;
}

export function AuthLayoutShell({ children }: AuthLayoutShellProps) {
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const tBrand = useTranslations("brand");
  const tNav = useTranslations("nav");
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  const handleLocaleChange = (nextLocale: string) => {
    if (nextLocale !== "ka" && nextLocale !== "en") {
      return;
    }
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div className="flex min-h-screen flex-col justify-between px-4 py-6 sm:px-8">
      {/* Shared Auth Top Controls: Logo, Language Switcher (URL), Theme Toggle */}
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
        <Link
          href="/"
          className={`figma-logo-stripes flex h-10 items-center justify-center rounded-lg border px-3.5 shadow-sm transition hover:scale-[1.03] ${
            isLight ? "border-zinc-300" : "border-white/15"
          }`}
        >
          <span className="figma-logo-text text-xl font-black tracking-wider">
            {tBrand("logo_text")}
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <Select value={locale} onValueChange={handleLocaleChange}>
            <SelectTrigger aria-label={tNav("language")} className="w-[88px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ka">ქარ</SelectItem>
              <SelectItem value="en">ENG</SelectItem>
            </SelectContent>
          </Select>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label={tNav("theme")}
          >
            {isLight ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </Button>
        </div>
      </header>

      {/* Centered Auth Card */}
      <main className="mx-auto my-10 w-full max-w-md">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-2xl sm:p-8">
          {children}
        </div>
      </main>

      <footer className="text-center text-xs text-[var(--text-secondary)]">
        {tBrand("footer_copy")}
      </footer>
    </div>
  );
}
