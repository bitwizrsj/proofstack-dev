"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Terminal, LogOut, User as UserIcon } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/challenges", label: "Challenges" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/submissions", label: "Submissions" },
];

export default function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <header className="glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href={session?.user ? "/dashboard" : "/"} className="flex items-center gap-2 group">
          <div className="w-8 h-8 flex items-center justify-center bg-white text-black rounded-sm font-mono font-bold text-sm group-hover:bg-amber-500 transition-colors">
            P
          </div>
          <span className="font-display font-semibold tracking-tight text-base">
            proofstack<span className="text-amber-500">.dev</span>
          </span>
        </Link>

        {session?.user && (
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((it) => {
              const isActive = pathname === it.href;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={`px-3 py-1.5 text-sm font-medium rounded-sm transition-colors ${
                    isActive ? "text-white bg-white/5" : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {it.label}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {session?.user ? (
            <>
              <Link
                href={`/u/${session.user.name}`} // using name instead of username temporarily or we can fetch username
                className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-sm btn-ghost"
              >
                <UserIcon size={14} />
                <span className="font-mono">{session.user.name}</span>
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
                <Terminal size={14} /> Start solving
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
