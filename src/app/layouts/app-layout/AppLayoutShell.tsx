"use client";

import React from "react";
import { useTranslations } from "next-intl";

interface AppLayoutShellProps {
  children: React.ReactNode;
}

export function AppLayoutShell({ children }: AppLayoutShellProps) {
  const tBrand = useTranslations("brand");

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">{children}</div>
      <footer className="mx-auto mt-16 w-full max-w-[1440px] border-t border-[var(--border-subtle)] px-4 py-8 text-center text-xs text-[var(--text-secondary)] sm:px-8">
        <p>{tBrand("footer_copy")}</p>
      </footer>
    </div>
  );
}
