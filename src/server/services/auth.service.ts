import { AppError, ERROR_CODES } from "@/shared/lib/errors";
import { usersStore } from "@/server/db/users.store";
import { setSessionCookie, clearSessionCookie } from "@/server/auth/session";
import type {
  AuthSessionResponse,
  AuthUser,
  LoginInput,
  RegisterInput,
  RegisterPendingResponse,
  VerifyOtpInput,
} from "@/types/auth";

function toPublicUser(user: AuthUser): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export const authService = {
  async login(input: LoginInput): Promise<AuthSessionResponse> {
    const existing = usersStore.findByEmail(input.email);
    if (!existing) {
      throw new AppError(
        ERROR_CODES.INVALID_CREDENTIALS,
        "Invalid email or password",
        401
      );
    }

    if (existing.password !== input.password) {
      throw new AppError(
        ERROR_CODES.INVALID_CREDENTIALS,
        "Invalid email or password",
        401
      );
    }

    const publicUser = toPublicUser(existing);
    await setSessionCookie(publicUser);
    return { user: publicUser };
  },

  async startRegister(input: RegisterInput): Promise<RegisterPendingResponse> {
    const existing = usersStore.findByEmail(input.email);
    if (existing) {
      throw new AppError(
        ERROR_CODES.EMAIL_ALREADY_EXISTS,
        "Email is already registered",
        409
      );
    }

    const otpCode = usersStore.savePendingRegistration(
      input.name,
      input.email,
      input.password
    );

    return {
      email: input.email.trim().toLowerCase(),
      requiresOtp: true,
      demoOtpHint: otpCode,
    };
  },

  async verifyOtpAndCreateAccount(
    input: VerifyOtpInput
  ): Promise<AuthSessionResponse> {
    const pending = usersStore.getPendingRegistration(input.email);
    if (!pending) {
      throw new AppError(ERROR_CODES.INVALID_OTP, "OTP expired or invalid", 400);
    }

    if (pending.otpCode !== input.code.trim()) {
      throw new AppError(ERROR_CODES.INVALID_OTP, "Invalid OTP code", 400);
    }

    const created = usersStore.createUser(
      pending.name,
      pending.email,
      pending.password
    );
    usersStore.deletePendingRegistration(pending.email);

    const publicUser = toPublicUser(created);
    await setSessionCookie(publicUser);
    return { user: publicUser };
  },

  async logout(): Promise<void> {
    await clearSessionCookie();
  },
};
