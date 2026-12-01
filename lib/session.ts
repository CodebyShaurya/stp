"use client";

import { useEffect, useState } from "react";
import type { Role } from "@/types";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: Role;
  roleLabel: string;
  password?: string;
  description: string;
}

export const APP_USERS: Record<"admin" | "engineer", AppUser> = {
  admin: {
    id: "usr-admin",
    name: "Aarav Sharma",
    email: "admin@stpmonitor.in",
    initials: "AS",
    role: "admin",
    roleLabel: "System Administrator",
    password: "admin123",
    description: "Full management, data entry, merged locations & gateways. No sensors.",
  },
  engineer: {
    id: "usr-engineer",
    name: "Vikram Singh",
    email: "engineer@stpmonitor.in",
    initials: "VS",
    role: "engineer",
    roleLabel: "Site Engineer",
    password: "engineer123",
    description: "Sensor telemetry focus with 15-min rolling averages. No reports.",
  },
};

export const COOKIE_KEYS = {
  ROLE: "stp_user_role",
  EMAIL: "stp_user_email",
  NAME: "stp_user_name",
  LOGGED_IN: "stp_logged_in",
} as const;

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[2]) : null;
}

export function setCookie(name: string, value: string, days: number = 30) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${expires}; SameSite=Lax`;
}

export function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
}

const STORAGE_KEY = "stp_active_user_role";
const SESSION_EVENT = "stp_session_change";

export function getStoredUser(): AppUser {
  if (typeof window === "undefined") {
    return APP_USERS.admin;
  }

  // 1. Check cookies first
  try {
    const roleFromCookie = getCookie(COOKIE_KEYS.ROLE) as "admin" | "engineer" | null;
    if (roleFromCookie && APP_USERS[roleFromCookie]) {
      return APP_USERS[roleFromCookie];
    }
  } catch {
    // Ignore cookie read error
  }

  // 2. Check localStorage as fallback
  try {
    const roleFromStorage = localStorage.getItem(STORAGE_KEY) as "admin" | "engineer" | null;
    if (roleFromStorage && APP_USERS[roleFromStorage]) {
      // Sync back to cookie
      setCookie(COOKIE_KEYS.ROLE, roleFromStorage);
      return APP_USERS[roleFromStorage];
    }
  } catch {
    // Ignore storage read error
  }

  return APP_USERS.admin;
}

export function saveUserSession(role: "admin" | "engineer") {
  const user = APP_USERS[role];
  if (!user) return;

  // Save to cookies
  setCookie(COOKIE_KEYS.ROLE, role);
  setCookie(COOKIE_KEYS.EMAIL, user.email);
  setCookie(COOKIE_KEYS.NAME, user.name);
  setCookie(COOKIE_KEYS.LOGGED_IN, "true");

  // Save to localStorage for redundancy
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, role);
      window.dispatchEvent(new Event(SESSION_EVENT));
    } catch {
      // Ignore
    }
  }
}

export function clearUserSession() {
  deleteCookie(COOKIE_KEYS.ROLE);
  deleteCookie(COOKIE_KEYS.EMAIL);
  deleteCookie(COOKIE_KEYS.NAME);
  deleteCookie(COOKIE_KEYS.LOGGED_IN);

  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(SESSION_EVENT));
    } catch {
      // Ignore
    }
  }
}

export function logout() {
  clearUserSession();
  if (typeof window !== "undefined") {
    window.location.replace("/login");
  }
}

export function switchUserAndReload(role: "admin" | "engineer") {
  saveUserSession(role);
  if (typeof window !== "undefined") {
    window.location.replace("/dashboard");
  }
}

export function useSession() {
  // Always start with APP_USERS.admin on initial render to match SSR HTML and avoid hydration mismatches
  const [user, setUser] = useState<AppUser>(APP_USERS.admin);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setUser(getStoredUser());

    const handleSync = () => {
      setUser(getStoredUser());
    };

    window.addEventListener(SESSION_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(SESSION_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const switchUser = (role: "admin" | "engineer") => {
    switchUserAndReload(role);
  };

  return {
    user,
    switchUser,
    logout,
    mounted,
    isAdmin: user.role === "admin",
    isEngineer: user.role === "engineer",
  };
}

export const currentUser: AppUser = APP_USERS.admin;
