
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  UserRound,
  Mail,
  GraduationCap,
  Save,
  LogOut,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type User = {
  name: string;
  email: string;
  role: "student" | "mentor";
};

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("techtutor-current-user");

    if (stored) {
      const currentUser = JSON.parse(stored);
      setUser(currentUser);
      setName(currentUser.name || "");
    }
  }, []);

  function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user || name.trim().length < 2) return;

    const updatedUser = { ...user, name: name.trim() };

    localStorage.setItem(
      "techtutor-current-user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
    setSaved(true);

    // Update the matching demo account too.
    const users = JSON.parse(localStorage.getItem("techtutor-users") || "[]");
    const updatedUsers = users.map((item: User & { password: string }) =>
      item.email === user.email
        ? { ...item, name: updatedUser.name }
        : item
    );

    localStorage.setItem("techtutor-users", JSON.stringify(updatedUsers));
  }

  function logout() {
    localStorage.removeItem("techtutor-current-user");
    router.push("/login");
  }

  if (!user) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-5">
        <div className="max-w-md rounded-3xl border border-sky-100 bg-white p-8 text-center shadow-sm">
          <UserRound className="mx-auto text-sky-600" size={40} />
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            Sign in to view your profile
          </h1>
          <p className="mt-2 text-slate-500">
            Your account information will appear here after login.
          </p>
          <button onClick={() => router.push("/login")} className="btn-primary mt-6">
            Go to Login
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm font-bold text-sky-700">
            <Sparkles size={16} /> Account settings
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            My Profile
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your TechTutor account information.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-sky-700 to-teal-700 p-8 text-white">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 text-3xl font-extrabold">
                {name.trim().charAt(0).toUpperCase() || "T"}
              </div>
              <div>
                <h2 className="text-2xl font-extrabold">{user.name}</h2>
                <p className="mt-1 text-sky-100">{user.email}</p>
                <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold capitalize">
                  <ShieldCheck size={14} /> {user.role} account
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <form onSubmit={saveProfile} className="max-w-xl space-y-6">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Full name
                </label>
                <div className="relative">
                  <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                  <input
                    required
                    minLength={2}
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setSaved(false);
                    }}
                    className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                  <input
                    value={user.email}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-slate-500"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Email editing is not available in this demo.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Account type
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <GraduationCap className="text-teal-700" size={22} />
                  <span className="font-semibold capitalize text-slate-700">
                    {user.role}
                  </span>
                </div>
              </div>

              {saved && (
                <p className="rounded-xl bg-teal-50 p-3 text-sm font-semibold text-teal-800">
                  Your profile has been saved in this browser.
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <button type="submit" className="btn-primary">
                  <Save size={17} /> Save Changes
                </button>

                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 font-bold text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={17} /> Log Out
                </button>
              </div>
            </form>
          </div>
        </div>

        <p className="mt-5 text-xs leading-5 text-slate-400">
          This prototype stores profile information in your browser. Secure
          account management will be implemented with the backend.
        </p>
      </div>
    </main>
  );
}
