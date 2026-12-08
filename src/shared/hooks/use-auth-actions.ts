"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useRouter } from "@/i18n/navigation";
import { getErrorTranslationKey } from "@/shared/lib/errors";
import type { ApiResponse } from "@/types/api";
import type {
  AuthSessionResponse,
  LoginInput,
  RegisterInput,
  RegisterPendingResponse,
  VerifyOtpInput,
} from "@/types/auth";

export function useAuthActions() {
  const router = useRouter();
  const tAuth = useTranslations("auth");
  const tErrors = useTranslations("errors");
  const [loading, setLoading] = useState(false);

  const login = async (input: LoginInput): Promise<boolean> => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json: ApiResponse<AuthSessionResponse> = await res.json();

      if (!json.ok) {
        toast.error(tErrors(getErrorTranslationKey(json.error.code)));
        return false;
      }

      toast.success(tAuth("login_success"));
      router.push("/");
      router.refresh();
      return true;
    } catch {
      toast.error(tErrors("internal_error"));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    input: RegisterInput
  ): Promise<RegisterPendingResponse | null> => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json: ApiResponse<RegisterPendingResponse> = await res.json();

      if (!json.ok) {
        toast.error(tErrors(getErrorTranslationKey(json.error.code)));
        return null;
      }

      toast.info(tAuth("otp_sent_toast"));
      return json.data;
    } catch {
      toast.error(tErrors("internal_error"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (input: VerifyOtpInput): Promise<boolean> => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json: ApiResponse<AuthSessionResponse> = await res.json();

      if (!json.ok) {
        toast.error(tErrors(getErrorTranslationKey(json.error.code)));
        return false;
      }

      toast.success(tAuth("register_success"));
      router.push("/");
      router.refresh();
      return true;
    } catch {
      toast.error(tErrors("internal_error"));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success(tAuth("logout_success"));
      router.push("/login");
      router.refresh();
    } catch {
      toast.error(tErrors("internal_error"));
    } finally {
      setLoading(false);
    }
  };

  return { loading, login, register, verifyOtp, logout };
}
