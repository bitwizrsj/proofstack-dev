"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Terminal, LogOut, User as UserIcon, Settings as SettingsIcon, Sun, Moon, Search, Bell, ChevronDown } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/zero-to-hero", label: "Learn" },
  { href: "/simulations", label: "Company Projects" },
];

export default function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const visibleNavItems = [...navItems];
  if (session?.user?.role === "ADMIN") {
    visibleNavItems.push({ href: "/admin", label: "Admin" });
  }

  const isChallengeWorkspace = pathname?.startsWith("/challenges/") && pathname !== "/challenges";
  const isSimulationWorkspace = pathname?.includes("/workspace");

  if (isChallengeWorkspace || isSimulationWorkspace) {
    return null;
  }

  return (
    <header className="glass sticky top-0 z-50 border-b border-slate-200/80 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href={session?.user ? "/dashboard" : "/"} className="flex items-center gap-1.5 group">
            <span className="text-orange-500 font-bold font-mono text-base">&lt;/&gt;</span>
            <span className="font-display font-bold tracking-tight text-base text-slate-900 dark:text-white">
              code.gessions
            </span>
          </Link>
          <span className="text-slate-300 dark:text-zinc-700 ml-1 select-none font-light">|</span>
        </div>

        {session?.user && (
          <nav className="hidden md:flex items-center gap-2">
            {visibleNavItems.map((it) => {
              const isActive =
                it.href === "/admin"
                  ? pathname?.startsWith("/admin")
                  : pathname === it.href;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                    isActive
                      ? "bg-[#fff2e8] dark:bg-orange-500/15 text-orange-600 dark:text-orange-400 font-semibold"
                      : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                  }`}
                >
                  {it.label}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-1.5">
          {/* Search Button */}
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            title="Search"
            aria-label="Search"
          >
            <Search size={15} />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Notifications Bell */}
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors relative"
            title="Notifications"
            aria-label="Notifications"
          >
            <Bell size={15} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-orange-500 rounded-full" />
          </button>

          {session?.user ? (
            <div className="flex items-center gap-1 ml-1">
              <Link
                href={`/u/${session.user.username}`}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border border-slate-200 dark:border-white/10 text-slate-800 dark:text-zinc-200 bg-white dark:bg-zinc-900 hover:border-slate-300 transition-colors shadow-2xs font-mono font-medium"
              >
                <UserIcon size={13} className="text-slate-600 dark:text-zinc-400" />
                <span>@{session.user.username}</span>
                <ChevronDown size={12} className="text-slate-400" />
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors ml-1"
                title="Sign out"
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 ml-1">
              <Link href="/login" className="px-3 py-1.5 text-xs font-medium rounded-full btn-ghost">
                Sign in
              </Link>
              <Link href="/register" className="px-4 py-1.5 text-xs font-semibold rounded-full bg-orange-500 hover:bg-orange-600 text-white inline-flex items-center gap-1.5 transition-colors">
                <Terminal size={13} /> Start practicing
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
