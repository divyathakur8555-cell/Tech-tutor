
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  GraduationCap,
  Menu,
  X,
  LayoutDashboard,
  Code2,
  Link2,
  UserRound,
} from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Classroom", href: "/session" },
  { label: "Join Meeting", href: "/join" },
  { label: "Roadmap", href: "/roadmap" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/95 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
            <GraduationCap size={25} />
          </span>
          <span>
            <span className="block text-xl font-extrabold text-slate-800">
              Tech<span className="text-sky-600">Tutor</span>
            </span>
            <span className="block text-[10px] tracking-wider text-teal-700">
              LEARN • BUILD • GROW
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                pathname === link.href
                  ? "bg-sky-100 text-sky-700"
                  : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/profile"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-sky-700"
          >
            <UserRound size={17} />
            Profile
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-sky-200 px-4 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-50"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Sign Up
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="rounded-lg p-2 text-slate-700 hover:bg-sky-50 md:hidden"
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-sky-100 bg-white p-4 shadow-lg md:hidden">
          <div className="container-page flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-sky-50"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/profile"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-sky-50"
            >
              Profile
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-sky-200 px-4 py-3 text-center font-semibold text-sky-700"
            >
              Login
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-sky-600 px-4 py-3 text-center font-semibold text-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
