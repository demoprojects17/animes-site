import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import type { ApiErrorResponse, ApiSuccessResponse } from "@/types/api";

export const ERROR_CODES = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  EMAIL_ALREADY_EXISTS: "EMAIL_ALREADY_EXISTS",
  INVALID_OTP: "INVALID_OTP",
  UNAUTHORIZED: "UNAUTHORIZED",
  NOT_FOUND: "NOT_FOUND",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly status: number;
  public readonly fieldErrors?: Record<string, string[]>;

  constructor(
    code: ErrorCode,
    message: string,
    status = 400,
    fieldErrors?: Record<string, string[]>
  ) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export function createSuccessResponse<T>(data: T, status = 200) {
  const body: ApiSuccessResponse<T> = { ok: true, data };
  return NextResponse.json(body, { status });
}

export function createErrorResponse(error: unknown) {
  if (error instanceof AppError) {
    const body: ApiErrorResponse = {
      ok: false,
      error: {
        code: error.code,
        message: error.message,
        fieldErrors: error.fieldErrors,
      },
    };
    return NextResponse.json(body, { status: error.status });
  }

  const fallback: ApiErrorResponse = {
    ok: false,
    error: {
      code: ERROR_CODES.INTERNAL_ERROR,
      message: "Unexpected server error",
    },
  };
  return NextResponse.json(fallback, { status: 500 });
}

export function formatZodError(error: ZodError): AppError {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "root";
    if (!fieldErrors[key]) {
      fieldErrors[key] = [];
    }
    fieldErrors[key].push(issue.message);
  }

  return new AppError(
    ERROR_CODES.VALIDATION_ERROR,
    "Validation failed",
    400,
    fieldErrors
  );
}

export function getErrorTranslationKey(code?: ErrorCode): string {
  if (code === ERROR_CODES.VALIDATION_ERROR) {
    return "validation_error";
  }
  if (code === ERROR_CODES.INVALID_CREDENTIALS) {
    return "invalid_credentials";
  }
  if (code === ERROR_CODES.EMAIL_ALREADY_EXISTS) {
    return "email_already_exists";
  }
  if (code === ERROR_CODES.INVALID_OTP) {
    return "invalid_otp";
  }
  if (code === ERROR_CODES.UNAUTHORIZED) {
    return "unauthorized";
  }
  return "internal_error";
}
