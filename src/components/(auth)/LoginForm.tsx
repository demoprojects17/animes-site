"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { loginFormSchema } from "@/shared/lib/validations";
import { useAuthActions } from "@/shared/hooks/use-auth-actions";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

export function LoginForm() {
  const t = useTranslations("auth");
  const tErr = useTranslations("errors");
  const { loading, login } = useAuthActions();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const fillDemo = () => {
    setEmail("demo@animehub.ge");
    setPassword("demo1234");
    setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsed = loginFormSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFormError(tErr("validation_error"));
      return;
    }

    await login(parsed.data);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
          {t("login_title")}
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {t("login_subtitle")}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="login-email">{t("email_label")}</Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder={t("email_placeholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="login-password">{t("password_label")}</Label>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder={t("password_placeholder")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {formError && (
          <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500">
            {formError}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? t("signing_in") : t("sign_in_button")}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="default"
          className="w-full"
          onClick={fillDemo}
        >
          <Sparkles className="h-4 w-4 text-amber-400" />
          {t("demo_fill_button")}
        </Button>
      </form>

      <p className="text-center text-xs text-[var(--text-secondary)]">
        {t("no_account_prompt")}{" "}
        <Link
          href="/register"
          className="font-semibold text-[var(--accent-primary)] hover:underline"
        >
          {t("create_account_link")}
        </Link>
      </p>
    </div>
  );
}
