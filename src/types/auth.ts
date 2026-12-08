export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  exp: number;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface VerifyOtpInput {
  email: string;
  code: string;
}

export interface AuthSessionResponse {
  user: AuthUser;
}

export interface RegisterPendingResponse {
  email: string;
  requiresOtp: true;
  demoOtpHint: string;
}
