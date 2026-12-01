import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_KEYS } from "@/lib/auth-constants";

export default function Home() {
  const isLoggedIn = cookies().get(COOKIE_KEYS.LOGGED_IN)?.value === "true";
  redirect(isLoggedIn ? "/dashboard" : "/login");
}
