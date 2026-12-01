"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { APP_USERS, COOKIE_KEYS, type AppUser } from "@/lib/auth-constants";

export { APP_USERS, COOKIE_KEYS, type AppUser };

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[2]) : null;
}

export function setCookie(name: string, value: string, days: number = 30) {
  if (typeof document === "undefined") return;
  const maxAge = days * 86400;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
}

const STORAGE_KEY = "stp_active_user_role";
const SESSION_EVENT = "stp_session_change";

export function getStoredUser(fallbackRole: "admin" | "engineer" = "admin"): AppUser {
  if (typeof window === "undefined") {
    return APP_USERS[fallbackRole];
  }

  try {
    const roleFromCookie = getCookie(COOKIE_KEYS.ROLE) as "admin" | "engineer" | null;
    if (roleFromCookie && APP_USERS[roleFromCookie]) {
      return APP_USERS[roleFromCookie];
    }
  } catch {
    // Ignore cookie read error
  }

  try {
    const roleFromStorage = localStorage.getItem(STORAGE_KEY) as "admin" | "engineer" | null;
    if (roleFromStorage && APP_USERS[roleFromStorage]) {
      return APP_USERS[roleFromStorage];
    }
  } catch {
    // Ignore storage read error
  }

  return APP_USERS[fallbackRole];
}

export function saveUserSession(role: "admin" | "engineer") {
  const user = APP_USERS[role];
  if (!user) return;

  setCookie(COOKIE_KEYS.ROLE, role);
  setCookie(COOKIE_KEYS.EMAIL, user.email);
  setCookie(COOKIE_KEYS.NAME, user.name);
  setCookie(COOKIE_KEYS.LOGGED_IN, "true");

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

interface SessionContextValue {
  user: AppUser;
  switchUser: (role: "admin" | "engineer") => void;
  logout: () => void;
  mounted: boolean;
  isAdmin: boolean;
  isEngineer: boolean;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({
  initialRole = "admin",
  children,
}: {
  initialRole?: "admin" | "engineer";
  children: ReactNode;
}) {
  const [user, setUser] = useState<AppUser>(APP_USERS[initialRole]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setUser(getStoredUser(initialRole));

    const handleSync = () => {
      setUser(getStoredUser(initialRole));
    };

    window.addEventListener(SESSION_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(SESSION_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, [initialRole]);

  const value: SessionContextValue = {
    user,
    switchUser: switchUserAndReload,
    logout,
    mounted,
    isAdmin: user.role === "admin",
    isEngineer: user.role === "engineer",
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  const [fallbackUser, setFallbackUser] = useState<AppUser>(APP_USERS.admin);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (ctx) return;
    setMounted(true);
    setFallbackUser(getStoredUser());
    const handleSync = () => setFallbackUser(getStoredUser());
    window.addEventListener(SESSION_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(SESSION_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, [ctx]);

  if (ctx) return ctx;

  return {
    user: fallbackUser,
    switchUser: switchUserAndReload,
    logout,
    mounted,
    isAdmin: fallbackUser.role === "admin",
    isEngineer: fallbackUser.role === "engineer",
  };
}

export const currentUser: AppUser = APP_USERS.admin;
