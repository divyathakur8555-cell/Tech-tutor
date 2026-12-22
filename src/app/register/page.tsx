"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  GraduationCap,
  Users,
  ArrowRight,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

type Role = "student" | "mentor";

export default function RegisterPage() {
  const router = useRouter();

  const [role, setRole] = useState<Role>("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error: signupError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: name.trim(),
            requested_role: role,
          },
        },
      });

      if (signupError) {
        setError(signupError.message);
        return;
      }

      if (!data.user) {
        setError("Unable to create your account.");
        return;
      }

      const hasSession = Boolean(data.session);

      if (hasSession) {
        const { error: profileError } = await supabase.from("profiles").upsert(
          {
            id: data.user.id,
            full_name: name.trim(),
            email: email.trim().toLowerCase(),
            requested_role: role,
            role: role === "mentor" ? "student" : "student",
            mentor_approved: false,
          },
          { onConflict: "id" },
        );

        if (profileError) {
          console.error("Profile creation error:", profileError);
          setError(
            "Your account was created, but your profile could not be saved. Please contact support.",
          );
          return;
        }

        if (role === "mentor") {
          await supabase.auth.signOut();

          setSuccess(
            "Your mentor application has been submitted. Please wait for approval.",
          );

          return;
        }

        router.push("/dashboard");
        router.refresh();
        return;
      }

      setSuccess(
        "Registration successful! Check your email to confirm your account before signing in.",
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-[85vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl rounded-3xl border border-sky-100 bg-white p-6 shadow-xl sm:p-10">
        <div className="mx-auto max-w-lg">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
              Join our community
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
              Create your account
            </h1>

            <p className="mt-3 text-sm text-slate-500">
              Start your learning journey with TechTutor.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("student")}
              className={`flex items-center justify-center gap-2 rounded-xl border p-4 font-semibold ${
                role === "student"
                  ? "border-sky-500 bg-sky-50 text-sky-700"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              <GraduationCap size={20} />
              Student
            </button>

            <button
              type="button"
              onClick={() => setRole("mentor")}
              className={`flex items-center justify-center gap-2 rounded-xl border p-4 font-semibold ${
                role === "mentor"
                  ? "border-teal-600 bg-teal-50 text-teal-700"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              <Users size={20} />
              Mentor
            </button>
          </div>

          <form onSubmit={handleRegister} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Full name
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-12 outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Confirm password
              </label>

              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {success && (
              <p
                role="status"
                className="rounded-xl bg-green-50 p-3 text-sm text-green-700"
              >
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-4 font-bold text-white transition hover:bg-sky-700 disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create Account"}

              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Already registered?{" "}
            <Link
              href="/login"
              className="font-bold text-sky-700 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
