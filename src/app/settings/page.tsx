"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Database,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SettingsPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!mounted) return;

      if (!user) {
        router.push("/login");
        return;
      }

      setEmail(user.email || "");

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .maybeSingle();

      if (mounted) {
        setFullName(profile?.full_name || "");
        setLoading(false);
      }
    }

    void loadProfile();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        if (!session && mounted) {
          router.push("/login");
        }
      },
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  async function saveProfile() {
    setMessage("");

    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName })
      .eq("id", user.id);

    if (error) {
      setMessage("Unable to save profile: " + error.message);
      return;
    }

    setMessage("Profile updated successfully.");
  }

  async function changePassword() {
    const newPassword = window.prompt("Enter your new password:");

    if (!newPassword) return;

    if (newPassword.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    const supabase = createClient();

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    setMessage(error ? error.message : "Password updated successfully.");
  }

  async function deleteAccount() {
    setMessage("For account deletion, please contact the administrator.");
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="animate-spin text-sky-600" size={32} />
      </div>
    );
  }

  const sections = [
    {
      title: "Account",
      description: "Manage your personal account information.",
      icon: User,
    },
    {
      title: "Appearance",
      description: "Choose your preferred application appearance.",
      icon: Palette,
    },
    {
      title: "Notifications",
      description: "Control your notification preferences.",
      icon: Bell,
    },
    {
      title: "Password & Security",
      description: "Keep your account secure.",
      icon: Shield,
    },
    {
      title: "Language & Preferences",
      description: "Manage your language preferences.",
      icon: Globe,
    },
    {
      title: "Data & Privacy",
      description: "Manage your personal data and privacy.",
      icon: Database,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => router.push("/dashboard")}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800">Settings</h1>
          <p className="mt-2 text-slate-500">
            Manage your TechTutor account and preferences.
          </p>
        </div>

        {message && (
          <div className="mb-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-800">
            {message}
          </div>
        )}

        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <User className="text-sky-600" size={23} />
            <h2 className="text-xl font-bold text-slate-800">
              Account Information
            </h2>
          </div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Full Name
          </label>
          <input
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className="mb-4 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
            placeholder="Enter your name"
          />

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email Address
          </label>
          <input
            value={email}
            disabled
            className="mb-5 w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500"
          />

          <button
            onClick={() => void saveProfile()}
            className="rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700"
          >
            Save Changes
          </button>
        </div>

        <div className="mb-6 space-y-3">
          {sections.slice(1).map((section) => {
            const Icon = section.icon;

            return (
              <div
                key={section.title}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{section.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {section.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-800">Preferences</h2>

          <label className="mb-5 flex items-center justify-between gap-4">
            <span>
              <span className="block font-semibold text-slate-700">
                Notifications
              </span>
              <span className="text-sm text-slate-500">
                Enable notification preferences.
              </span>
            </span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(event) => setNotifications(event.target.checked)}
              className="h-5 w-5 accent-sky-600"
            />
          </label>

          <label className="flex items-center justify-between gap-4">
            <span>
              <span className="block font-semibold text-slate-700">
                Dark Mode Preference
              </span>
              <span className="text-sm text-slate-500">
                Save your preferred appearance setting.
              </span>
            </span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(event) => setDarkMode(event.target.checked)}
              className="h-5 w-5 accent-sky-600"
            />
          </label>
        </div>

        <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-bold text-red-600">
            Delete Account
          </h2>
          <p className="mb-4 text-sm text-slate-500">
            Contact the administrator to request permanent account deletion.
          </p>
          <button
            onClick={() => void deleteAccount()}
            className="rounded-xl bg-red-50 px-5 py-3 font-semibold text-red-600 hover:bg-red-100"
          >
            Request Account Deletion
          </button>
        </div>
      </div>
    </main>
  );
}
