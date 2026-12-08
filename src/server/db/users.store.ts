import type { AuthUser } from "@/types/auth";

export interface StoredUser extends AuthUser {
  password: string;
}

interface PendingRegistration {
  name: string;
  email: string;
  password: string;
  otpCode: string;
}

const DEMO_OTP_CODE = "123456";

// Persist across hot reloads in dev mode using globalThis
const globalStore = globalThis as unknown as {
  __animeUsers?: Map<string, StoredUser>;
  __animePendingOtps?: Map<string, PendingRegistration>;
};

function getUsersMap(): Map<string, StoredUser> {
  if (!globalStore.__animeUsers) {
    const map = new Map<string, StoredUser>();
    map.set("demo@animehub.ge", {
      id: "user_demo_1",
      name: "გიორგი",
      email: "demo@animehub.ge",
      password: "demo1234",
    });
    globalStore.__animeUsers = map;
  }
  return globalStore.__animeUsers;
}

function getPendingMap(): Map<string, PendingRegistration> {
  if (!globalStore.__animePendingOtps) {
    globalStore.__animePendingOtps = new Map<string, PendingRegistration>();
  }
  return globalStore.__animePendingOtps;
}

export const usersStore = {
  findByEmail(email: string): StoredUser | undefined {
    return getUsersMap().get(email.trim().toLowerCase());
  },

  createUser(name: string, email: string, password: string): StoredUser {
    const normalized = email.trim().toLowerCase();
    const user: StoredUser = {
      id: `user_${Date.now()}`,
      name: name.trim(),
      email: normalized,
      password,
    };
    getUsersMap().set(normalized, user);
    return user;
  },

  savePendingRegistration(name: string, email: string, password: string): string {
    const normalized = email.trim().toLowerCase();
    getPendingMap().set(normalized, {
      name: name.trim(),
      email: normalized,
      password,
      otpCode: DEMO_OTP_CODE,
    });
    return DEMO_OTP_CODE;
  },

  getPendingRegistration(email: string): PendingRegistration | undefined {
    return getPendingMap().get(email.trim().toLowerCase());
  },

  deletePendingRegistration(email: string): void {
    getPendingMap().delete(email.trim().toLowerCase());
  },
};
