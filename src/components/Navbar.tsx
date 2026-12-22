"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type {
  AuthChangeEvent,
  Session,
  User as SupabaseUser,
} from "@supabase/supabase-js";
import {
  GraduationCap,
  Menu,
  X,
  LogOut,
  Loader2,
  Video,
  Settings,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

const links = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
];

type Classroom = {
  id: string;
  room_name: string;
  accepted_at: string | null;
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [openingClassroom, setOpeningClassroom] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function getUser() {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (mounted) {
        setUser(currentUser);
        setLoading(false);
      }
    }

    void getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        if (mounted) {
          setUser(session?.user ?? null);
          setLoading(false);
        }
      },
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    setLoggingOut(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      alert("Unable to log out. Please try again.");
      setLoggingOut(false);
      return;
    }

    setUser(null);
    setMobileOpen(false);
    router.push("/login");
    router.refresh();
    setLoggingOut(false);
  }

  async function handleOpenClassroom() {
    if (!user) {
      router.push("/login");
      setMobileOpen(false);
      return;
    }

    if (openingClassroom) return;

    setOpeningClassroom(true);
    setMobileOpen(false);

    try {
      const supabase = createClient();

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileError || !profile) {
        throw new Error("Unable to identify your account role.");
      }

      let query = supabase
        .from("invitations")
        .select("id, room_name, accepted_at")
        .not("accepted_at", "is", null)
        .is("ended_at", null);

      if (profile.role === "mentor") {
        query = query.eq("mentor_id", user.id);
      } else if (profile.role === "student") {
        query = query.eq("accepted_by", user.id);
      } else {
        throw new Error("Your account does not have a valid classroom role.");
      }

      const { data, error } = await query.order("accepted_at", {
        ascending: false,
      });

      if (error) {
        console.error("Classroom lookup error:", error);
        throw new Error("Unable to load your classrooms. Please try again.");
      }

      const classrooms = Array.from(
        new Map(
          ((data || []) as Classroom[]).map((item: Classroom) => [
            item.room_name,
            item,
          ]),
        ).values(),
      );

      if (classrooms.length === 0) {
        alert(
          "You don't have an accepted active classroom yet. Please accept an invitation or wait for your student to accept it.",
        );

        router.push("/dashboard");
        return;
      }

      if (classrooms.length === 1) {
        router.push(
          `/session?room=${encodeURIComponent(classrooms[0].room_name)}`,
        );
        return;
      }

      const options = classrooms
        .map((classroom, index) => `${index + 1}. ${classroom.room_name}`)
        .join("\n");

      const choice = window.prompt(
        `You have ${classrooms.length} active classrooms.\n\n${options}\n\nEnter the classroom number to join:`,
      );

      if (choice === null) return;

      const selectedIndex = Number(choice.trim()) - 1;

      if (
        !Number.isInteger(selectedIndex) ||
        selectedIndex < 0 ||
        selectedIndex >= classrooms.length
      ) {
        alert("Invalid classroom selection. Please try again.");
        return;
      }

      const selectedClassroom = classrooms[selectedIndex];

      router.push(
        `/session?room=${encodeURIComponent(selectedClassroom.room_name)}`,
      );
    } catch (error) {
      console.error("Open classroom error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Unable to open your classroom.",
      );
    } finally {
      setOpeningClassroom(false);
    }
  }

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  function getLinkClass(href: string) {
    return `rounded-xl px-3 py-2 text-sm font-semibold transition ${
      pathname === href
        ? "bg-sky-100 text-sky-700"
        : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"
    }`;
  }

  const classroomClass = `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
    pathname === "/session"
      ? "bg-sky-100 text-sky-700"
      : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"
  }`;

  const settingsClass = `flex items-center gap-2 text-sm font-semibold transition ${
    pathname === "/settings"
      ? "text-sky-700"
      : "text-slate-600 hover:text-sky-700"
  }`;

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
              className={getLinkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => void handleOpenClassroom()}
            disabled={openingClassroom}
            className={`${classroomClass} disabled:opacity-60`}
          >
            {openingClassroom ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Video size={16} />
            )}
            {openingClassroom ? "Loading..." : "Classroom"}
          </button>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {loading ? (
            <span className="text-sm text-slate-400">Loading...</span>
          ) : user ? (
            <>
              <Link href="/settings" className={settingsClass}>
                <Settings size={17} />
                Settings
              </Link>

              <button
                type="button"
                onClick={() => void handleLogout()}
                disabled={loggingOut}
                className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
              >
                <LogOut size={16} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
          ) : (
            <>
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
            </>
          )}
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
                onClick={closeMobileMenu}
                className={getLinkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => void handleOpenClassroom()}
              disabled={openingClassroom}
              className={`${classroomClass} w-full disabled:opacity-60`}
            >
              {openingClassroom ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Video size={17} />
              )}
              {openingClassroom ? "Loading classroom..." : "Classroom"}
            </button>

            {loading ? (
              <p className="px-4 py-3 text-sm text-slate-400">
                Loading account...
              </p>
            ) : user ? (
              <>
                <Link
                  href="/settings"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-sky-50"
                >
                  <Settings size={18} />
                  Settings
                </Link>

                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  disabled={loggingOut}
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                >
                  <LogOut size={18} />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="rounded-xl border border-sky-200 px-4 py-3 text-center font-semibold text-sky-700"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={closeMobileMenu}
                  className="rounded-xl bg-sky-600 px-4 py-3 text-center font-semibold text-white"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
