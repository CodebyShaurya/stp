import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { SessionProvider } from "@/lib/session";
import { COOKIE_KEYS } from "@/lib/auth-constants";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const isLoggedIn = cookieStore.get(COOKIE_KEYS.LOGGED_IN)?.value === "true";

  if (!isLoggedIn) {
    redirect("/login");
  }

  const roleCookie = cookieStore.get(COOKIE_KEYS.ROLE)?.value;
  const initialRole: "admin" | "engineer" = roleCookie === "engineer" ? "engineer" : "admin";

  return (
    <SessionProvider initialRole={initialRole}>
      <div className="min-h-screen">
        <Sidebar />
        <div className="lg:pl-24">{children}</div>
      </div>
    </SessionProvider>
  );
}
