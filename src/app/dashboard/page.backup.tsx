"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  UserRound,
  BookOpen,
  CalendarDays,
  Clock,
  Video,
  Map,
  Mail,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

interface Profile {
  id: string;
  full_name: string | null;
  role: string | null;
}

export default function DashboardPage() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      // Get the currently signed-in user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.replace("/login");
        return;
      }

      // Email comes from Supabase Authentication
      setEmail(user.email || "");

      // Fetch only columns that exist in the profiles table
      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("id, full_name, role")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        throw new Error(profileError.message);
      }

      if (!data) {
        throw new Error("Your profile was not found. Please contact support.");
      }

      setProfile(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load your dashboard.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <main className="container-page flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-9 w-9 animate-spin text-sky-600" />
          <p className="mt-3 text-slate-600">Loading your dashboard...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container-page min-h-screen py-16">
        <div className="card mx-auto max-w-xl p-8 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500" />

          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Dashboard Error
          </h1>

          <p className="mt-3 text-red-600">{error}</p>

          <button
            onClick={loadDashboard}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700"
          >
            <RefreshCw size={18} />
            Try Again
          </button>
        </div>
      </main>
    );
  }

  const name = profile?.full_name || "User";
  const role = profile?.role || "student";
  const isMentor = role.toLowerCase() === "mentor";

  return (
    <main className="container-page min-h-screen py-10">
      {/* Welcome */}
      <section className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Welcome, {name}!
        </h1>

        <p className="mt-2 text-slate-600">
          Welcome to your TechTutor dashboard.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">My Role</p>
            <h2 className="mt-2 text-xl font-bold capitalize text-slate-900">
              {role}
            </h2>
            <p className="mt-1 text-xs text-slate-500">Your account role</p>
          </div>

          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <UserRound size={23} />
          </div>
        </div>

        <div className="card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">Learning</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">Active</h2>
            <p className="mt-1 text-xs text-slate-500">Continue your journey</p>
          </div>

          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <BookOpen size={23} />
          </div>
        </div>

        <div className="card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">Sessions</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">Ready</h2>
            <p className="mt-1 text-xs text-slate-500">Online classroom</p>
          </div>

          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <CalendarDays size={23} />
          </div>
        </div>

        <div className="card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">Progress</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Getting started
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Your learning progress
            </p>
          </div>

          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <Clock size={23} />
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="mt-10">
        <h2 className="mb-5 text-xl font-bold text-slate-900">Quick Access</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Profile */}
          <Link
            href="/profile"
            className="card flex items-center gap-4 p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <UserRound size={30} className="text-blue-600" />

            <div>
              <h3 className="font-semibold text-slate-900">My Profile</h3>
              <p className="text-sm text-slate-500">
                View and manage your profile
              </p>
            </div>
          </Link>

          {/* Classroom */}
          <Link
            href="/session"
            className="card flex items-center gap-4 p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <Video size={30} className="text-blue-600" />

            <div>
              <h3 className="font-semibold text-slate-900">Classroom</h3>
              <p className="text-sm text-slate-500">
                Join your online classroom
              </p>
            </div>
          </Link>

          {/* Roadmap */}
          <Link
            href="/roadmap"
            className="card flex items-center gap-4 p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <Map size={30} className="text-blue-600" />

            <div>
              <h3 className="font-semibold text-slate-900">Learning Roadmap</h3>
              <p className="text-sm text-slate-500">
                Explore your learning path
              </p>
            </div>
          </Link>

          {/* Mentor Invitations */}
          {isMentor && (
            <Link
              href="/invitations"
              className="card flex items-center gap-4 p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Mail size={30} className="text-blue-600" />

              <div>
                <h3 className="font-semibold text-slate-900">
                  Invite Students
                </h3>
                <p className="text-sm text-slate-500">
                  Create classroom invitations
                </p>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Account Information */}
      <section className="card mt-8 p-6">
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          Account Information
        </h2>

        <div className="space-y-4 text-sm">
          <p className="text-slate-600">
            <span className="font-semibold text-slate-800">Name:</span> {name}
          </p>

          <p className="text-slate-600">
            <span className="font-semibold text-slate-800">Email:</span>{" "}
            {email || "Not available"}
          </p>

          <p className="text-slate-600">
            <span className="font-semibold text-slate-800">Role:</span>{" "}
            <span className="capitalize">{role}</span>
          </p>

          <p className="text-slate-600">
            <span className="font-semibold text-slate-800">Account ID:</span>{" "}
            <span className="break-all">{profile?.id}</span>
          </p>
        </div>
      </section>
    </main>
  );
}
