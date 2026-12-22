"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserRound, Mail, ShieldCheck, Loader2 } from "lucide-react";

import { createClient } from "@/lib/supabase/client";

interface Profile {
  id: string;
  full_name: string | null;
  role: string | null;
}

export default function ProfilePage() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.replace("/login");
        return;
      }

      setEmail(user.email || "");

      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("id, full_name, role")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        setError(profileError.message);
        setLoading(false);
        return;
      }

      if (!data) {
        setError("Your profile record was not found.");
        setLoading(false);
        return;
      }

      setProfile(data);
      setLoading(false);
    }

    loadProfile();
  }, [router]);

  if (loading) {
    return (
      <main className="container-page flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-sky-600" />
          <p className="mt-3 text-gray-600">Loading your profile...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container-page py-12">
        <div className="card p-6">
          <h1 className="text-xl font-bold text-red-600">Profile Error</h1>
          <p className="mt-2 text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-sky-600 px-5 py-2 text-white hover:bg-sky-700"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="container-page min-h-screen py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
          <p className="mt-2 text-slate-600">
            View your TechTutor account information.
          </p>
        </div>

        <div className="card overflow-hidden">
          <div className="bg-sky-600 px-6 py-8 text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-sky-600">
                <UserRound size={34} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  {profile?.full_name || "User"}
                </h2>
                <p className="mt-1 capitalize text-sky-100">
                  {profile?.role || "Role not assigned"}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-sky-100 p-3 text-sky-700">
                <UserRound size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-semibold text-slate-800">
                  {profile?.full_name || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-sky-100 p-3 text-sky-700">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="font-semibold text-slate-800">
                  {email || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-sky-100 p-3 text-sky-700">
                <ShieldCheck size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Account Role</p>
                <p className="font-semibold capitalize text-slate-800">
                  {profile?.role || "Not assigned"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          Your account information is managed through TechTutor.
        </div>
      </div>
    </main>
  );
}
