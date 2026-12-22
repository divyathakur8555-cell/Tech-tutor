
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Code2,
  Eye,
  EyeOff,
  Mail,
  Lock,
  GraduationCap,
  Users,
  ArrowRight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Role = "student" | "mentor";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    try {
      // Authenticate against real Supabase Auth.
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

      if (loginError || !data.user) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      // Retrieve the user's actual permissions from Supabase.
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role, requested_role, mentor_approved")
        .eq("id", data.user.id)
        .single();

      if (profileError || !profile) {
        await supabase.auth.signOut();
        setError(
          "Your account profile could not be found. Please contact support."
        );
        return;
      }

      // Mentor access requires both an approved flag and mentor role.
      if (role === "mentor") {
        if (profile.requested_role !== "mentor" && profile.role !== "mentor") {
          await supabase.auth.signOut();
          setError(
            "This account was not registered as a mentor. Please select Student or use a mentor account."
          );
          return;
        }

        if (
          profile.role !== "mentor" ||
          profile.mentor_approved !== true
        ) {
          await supabase.auth.signOut();
          setError(
            "Your mentor application is awaiting approval. You can sign in as a mentor after your application has been approved."
          );
          return;
        }
      }

      // Student accounts must not use mentor permissions.
      if (role === "student") {
        if (profile.role !== "student" || profile.requested_role === "mentor") {
          await supabase.auth.signOut();

          setError(
            profile.requested_role === "mentor"
              ? "This account was registered as a mentor. Please select Mentor."
              : "This account does not have student access."
          );
          return;
        }
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      await supabase.auth.signOut();
      setError("Unable to sign in. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-[85vh] items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-xl md:grid-cols-2">
        <section className="hidden flex-col justify-between bg-gradient-to-br from-sky-700 to-teal-700 p-10 text-white md:flex">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Code2 size={32} />
            </div>

            <h1 className="mt-10 text-4xl font-extrabold leading-tight">
              Welcome back to your learning journey.
            </h1>

            <p className="mt-5 leading-7 text-sky-100">
              Pick up where you left off, meet your mentor, and keep turning
              ideas into projects.
            </p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="text-lg font-bold">Learn • Build • Grow</p>
            <p className="mt-2 text-sm text-sky-100">
              Small steps today. Brilliant projects tomorrow.
            </p>
          </div>
        </section>

        <section className="p-6 sm:p-10">
          <div className="mx-auto max-w-md">
            <div className="mb-8 text-center md:text-left">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 md:hidden">
                <Code2 size={27} />
              </div>

              <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
                Your TechTutor account
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                Welcome back!
              </h2>

              <p className="mt-2 text-slate-500">
                Sign in to continue learning.
              </p>
            </div>

            <div className="mb-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setRole("student");
                  setError("");
                }}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 font-semibold transition ${
                  role === "student"
                    ? "border-sky-500 bg-sky-50 text-sky-700"
                    : "border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                <GraduationCap size={19} /> Student
              </button>

              <button
                type="button"
                onClick={() => {
                  setRole("mentor");
                  setError("");
                }}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 font-semibold transition ${
                  role === "mentor"
                    ? "border-teal-600 bg-teal-50 text-teal-700"
                    : "border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Users size={19} /> Mentor
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={19}
                  />

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={19}
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-12 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />

                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-700"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-3.5 font-bold text-white shadow-lg shadow-sky-100 transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-bold text-sky-700 hover:underline"
              >
                Create one
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
