"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Terminal, LogOut, User as UserIcon, Settings as SettingsIcon, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/challenges", label: "Challenges" },
  { href: "/zero-to-hero", label: "Zero to Hero" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/submissions", label: "Submissions" },
];

export default function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const visibleNavItems = [...navItems];
  if (session?.user?.role === "ADMIN") {
    visibleNavItems.push({ href: "/admin/challenges", label: "Admin" });
  }

  const isChallengeWorkspace = pathname?.startsWith("/challenges/") && pathname !== "/challenges";

  if (isChallengeWorkspace) {
    return null;
  }

  return (
    <header className="glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href={session?.user ? "/dashboard" : "/"} className="flex items-center gap-2 group">
          <div className="w-8 h-8 flex items-center justify-center bg-fg text-bg rounded-sm font-mono font-bold text-sm group-hover:bg-amber-500 group-hover:text-white transition-colors">
            P
          </div>
          <span className="font-display font-semibold tracking-tight text-base">
            proofstack<span className="text-amber-500">.dev</span>
          </span>
        </Link>

        {session?.user && (
          <nav className="hidden md:flex items-center gap-1">
            {visibleNavItems.map((it) => {
              const isActive = pathname === it.href;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={`px-3 py-1.5 text-sm font-medium rounded-sm transition-colors ${
                    isActive ? "text-fg bg-black/5 dark:bg-white/10" : "text-fg-muted hover:text-fg hover:bg-black/5 dark:hover:bg-white/10"
                  }`}
                >
                  {it.label}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-sm btn-ghost transition-all mr-1"
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          {session?.user ? (
            <>
              <Link
                href={`/u/${session.user.username}`}
                className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-sm btn-ghost"
              >
                <UserIcon size={14} />
                <span className="font-mono">@{session.user.username}</span>
              </Link>
              <Link
                href="/settings"
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-sm btn-ghost"
                title="Settings"
              >
                <SettingsIcon size={14} />
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-sm btn-ghost"
              >
                <LogOut size={14} />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 py-1.5 text-sm rounded-sm btn-ghost">
                Sign in
              </Link>
              <Link href="/register" className="px-4 py-1.5 text-sm rounded-sm btn-primary inline-flex items-center gap-1.5">
                <Terminal size={14} /> Start practicing
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
