"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { otpFormSchema, registerFormSchema } from "@/shared/lib/validations";
import { useAuthActions } from "@/shared/hooks/use-auth-actions";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/shared/ui/input-otp";

export function RegisterForm() {
  const t = useTranslations("auth");
  const tErr = useTranslations("errors");
  const { loading, register, verifyOtp } = useAuthActions();

  const [step, setStep] = useState<"details" | "otp">("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsed = registerFormSchema.safeParse({ name, email, password });
    if (!parsed.success) {
      setFormError(tErr("validation_error"));
      return;
    }

    const pending = await register(parsed.data);
    if (!pending) {
      return;
    }
    setEmail(pending.email);
    setStep("otp");
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsed = otpFormSchema.safeParse({ email, code: otpCode });
    if (!parsed.success) {
      setFormError(tErr("invalid_otp"));
      return;
    }

    await verifyOtp(parsed.data);
  };

  if (step === "otp") {
    return (
      <div className="space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
            {t("otp_title")}
          </h1>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {t("otp_subtitle")}
          </p>
        </div>

        <form onSubmit={handleOtpSubmit} className="space-y-5">
          <InputOTP maxLength={6} value={otpCode} onChange={setOtpCode}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>

          {formError && (
            <p className="rounded-xl bg-red-500/10 px-3 py-2 text-center text-xs font-medium text-red-500">
              {formError}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? t("verifying_otp") : t("verify_otp_button")}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="default"
            className="w-full"
            onClick={() => setStep("details")}
          >
            {t("back_to_register")}
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
          {t("register_title")}
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {t("register_subtitle")}
        </p>
      </div>

      <form onSubmit={handleRegisterSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="register-name">{t("name_label")}</Label>
          <Input
            id="register-name"
            type="text"
            autoComplete="name"
            placeholder={t("name_placeholder")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="register-email">{t("email_label")}</Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder={t("email_placeholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="register-password">{t("password_label")}</Label>
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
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
          {loading ? t("registering") : t("register_button")}
        </Button>
      </form>

      <p className="text-center text-xs text-[var(--text-secondary)]">
        {t("have_account_prompt")}{" "}
        <Link
          href="/login"
          className="font-semibold text-[var(--accent-primary)] hover:underline"
        >
          {t("sign_in_link")}
        </Link>
      </p>
    </div>
  );
}
