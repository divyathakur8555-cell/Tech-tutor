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
  Trash2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface Profile {
  id: string;
  full_name: string | null;
  role: string | null;
}

interface Invitation {
  id: string;
  mentor_id: string;
  student_email: string;
  room_name: string;
  accepted_by: string | null;
  accepted_at: string | null;
  expires_at: string;
  created_at: string;
  ended_at: string | null;
}

async function readApiResponse(response: Response) {
  const text = await response.text();

  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error(
      `The server returned an invalid response (HTTP ${response.status}). Check the API route and VS Code terminal.`,
    );
  }
}

export default function DashboardPage() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [acceptedInvitations, setAcceptedInvitations] = useState<Invitation[]>(
    [],
  );

  const [acceptingId, setAcceptingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [invitationError, setInvitationError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function loadDashboard() {
    setLoading(true);
    setError("");
    setInvitationError("");
    setSuccessMessage("");

    try {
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

      const { data: userProfile, error: profileError } = await supabase
        .from("profiles")
        .select("id, full_name, role")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) throw new Error(profileError.message);
      if (!userProfile) throw new Error("Your profile was not found.");

      setProfile(userProfile);

      const currentRole = userProfile.role?.toLowerCase();

      const invitationFields =
        "id, mentor_id, student_email, room_name, accepted_by, accepted_at, expires_at, created_at, ended_at";

      if (currentRole === "student") {
        const { data: pending, error: pendingError } = await supabase
          .from("invitations")
          .select(invitationFields)
          .ilike("student_email", user.email || "")
          .is("accepted_at", null)
          .is("ended_at", null)
          .gt("expires_at", new Date().toISOString())
          .order("created_at", { ascending: false });

        if (pendingError) throw new Error(pendingError.message);

        setInvitations((pending || []) as Invitation[]);

        const { data: accepted, error: acceptedError } = await supabase
          .from("invitations")
          .select(invitationFields)
          .eq("accepted_by", user.id)
          .not("accepted_at", "is", null)
          .is("ended_at", null)
          .order("accepted_at", { ascending: false });

        if (acceptedError) throw new Error(acceptedError.message);

        setAcceptedInvitations((accepted || []) as Invitation[]);
      } else if (currentRole === "mentor") {
        const { data: sent, error: sentError } = await supabase
          .from("invitations")
          .select(invitationFields)
          .eq("mentor_id", user.id)
          .order("created_at", { ascending: false });

        if (sentError) throw new Error(sentError.message);

        const allSent: Invitation[] = (sent || []) as Invitation[];

        setInvitations(
          allSent.filter(
            (item: Invitation) =>
              !item.accepted_at &&
              !item.ended_at &&
              new Date(item.expires_at).getTime() > Date.now(),
          ),
        );

        setAcceptedInvitations(
          allSent.filter(
            (item: Invitation) => Boolean(item.accepted_at) && !item.ended_at,
          ),
        );
      } else {
        setInvitations([]);
        setAcceptedInvitations([]);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load dashboard.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function acceptInvitation(invitationId: string) {
    setAcceptingId(invitationId);
    setInvitationError("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/invitations/accept-pending", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitationId }),
      });

      const result = await readApiResponse(response);

      if (!response.ok) {
        throw new Error(
          result.error || result.details || "Could not accept invitation.",
        );
      }

      if (!result.roomName) {
        throw new Error("The server did not return a classroom room name.");
      }

      router.push(`/session?room=${encodeURIComponent(result.roomName)}`);
    } catch (err) {
      setInvitationError(
        err instanceof Error ? err.message : "Could not accept invitation.",
      );
    } finally {
      setAcceptingId("");
    }
  }

  async function deleteInvitation(invitation: Invitation) {
    const confirmed = window.confirm(
      `Permanently delete this invitation for ${invitation.student_email}?\n\nThis will remove it from both the mentor's and student's dashboards. ${
        invitation.accepted_at
          ? "The associated classroom will also become unavailable."
          : ""
      }`,
    );

    if (!confirmed) return;

    setDeletingId(invitation.id);
    setInvitationError("");
    setSuccessMessage("");

    try {
      const supabase = createClient();

      const { error: deleteError } = await supabase
        .from("invitations")
        .delete()
        .eq("id", invitation.id);

      if (deleteError) {
        throw new Error(deleteError.message);
      }

      setInvitations((current) =>
        current.filter((item: Invitation) => item.id !== invitation.id),
      );

      setAcceptedInvitations((current) =>
        current.filter((item: Invitation) => item.id !== invitation.id),
      );

      setSuccessMessage("Invitation deleted successfully.");
    } catch (err) {
      setInvitationError(
        err instanceof Error ? err.message : "Unable to delete invitation.",
      );
    } finally {
      setDeletingId("");
    }
  }

  function joinClassroom(roomName: string) {
    router.push(`/session?room=${encodeURIComponent(roomName)}`);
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
          <h1 className="mt-4 text-2xl font-bold">Dashboard Error</h1>
          <p className="mt-3 text-red-600">{error}</p>

          <button
            onClick={loadDashboard}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white"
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
      <section className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Welcome, {name}!
        </h1>
        <p className="mt-2 text-slate-600">
          Welcome to your TechTutor dashboard.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">My Role</p>
            <h2 className="mt-2 text-xl font-bold capitalize">{role}</h2>
            <p className="mt-1 text-xs text-slate-500">Your account role</p>
          </div>
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <UserRound size={23} />
          </div>
        </div>

        <div className="card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">Learning</p>
            <h2 className="mt-2 text-xl font-bold">Active</h2>
            <p className="mt-1 text-xs text-slate-500">Continue your journey</p>
          </div>
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <BookOpen size={23} />
          </div>
        </div>

        <div className="card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">Sessions</p>
            <h2 className="mt-2 text-xl font-bold">Ready</h2>
            <p className="mt-1 text-xs text-slate-500">Online classroom</p>
          </div>
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <CalendarDays size={23} />
          </div>
        </div>

        <div className="card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-slate-500">Progress</p>
            <h2 className="mt-2 text-xl font-bold">Getting started</h2>
            <p className="mt-1 text-xs text-slate-500">
              Your learning progress
            </p>
          </div>
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <Clock size={23} />
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-5 text-xl font-bold">
          {isMentor ? "Invitations Sent" : "Pending Classroom Invitations"}
        </h2>

        {invitationError && (
          <div className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {invitationError}
          </div>
        )}

        {successMessage && (
          <div className="mb-4 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            {successMessage}
          </div>
        )}

        {invitations.length === 0 ? (
          <div className="card p-6">
            <p className="text-slate-600">
              {isMentor
                ? "You have no pending invitations."
                : "You have no pending classroom invitations."}
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {invitations.map((invitation) => (
              <div
                key={invitation.id}
                className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <h3 className="font-bold">Classroom Invitation</h3>

                  <p className="mt-1 break-all text-sm text-slate-600">
                    {isMentor
                      ? `Student: ${invitation.student_email}`
                      : `Mentor ID: ${invitation.mentor_id}`}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Expires: {new Date(invitation.expires_at).toLocaleString()}
                  </p>

                  {isMentor && (
                    <p className="mt-1 text-sm text-amber-700">
                      Waiting for student acceptance
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!isMentor && (
                    <button
                      onClick={() => acceptInvitation(invitation.id)}
                      disabled={acceptingId !== "" || deletingId !== ""}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700 disabled:opacity-60"
                    >
                      {acceptingId === invitation.id ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Accepting...
                        </>
                      ) : (
                        <>
                          <Video size={18} />
                          Accept Invitation
                        </>
                      )}
                    </button>
                  )}

                  <button
                    onClick={() => deleteInvitation(invitation)}
                    disabled={deletingId !== "" || acceptingId !== ""}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-semibold text-red-700 hover:bg-red-100 disabled:opacity-60"
                  >
                    {deletingId === invitation.id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Trash2 size={18} />
                    )}
                    {deletingId === invitation.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-5 text-xl font-bold">My Classrooms</h2>

        {acceptedInvitations.length === 0 ? (
          <div className="card p-6">
            <p className="text-slate-600">
              No accepted classrooms are currently available.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {acceptedInvitations.map((invitation) => (
              <div
                key={invitation.id}
                className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <h3 className="font-bold">TechTutor Live Classroom</h3>

                  <p className="mt-1 break-all text-sm text-slate-600">
                    {isMentor
                      ? `Student: ${invitation.student_email}`
                      : `Mentor ID: ${invitation.mentor_id}`}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Your classroom is ready to join.
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Accepted:{" "}
                    {invitation.accepted_at
                      ? new Date(invitation.accepted_at).toLocaleString()
                      : "N/A"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => joinClassroom(invitation.room_name)}
                    disabled={deletingId !== ""}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700 disabled:opacity-60"
                  >
                    <Video size={18} />
                    Join Classroom
                  </button>

                  <button
                    onClick={() => deleteInvitation(invitation)}
                    disabled={deletingId !== ""}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-semibold text-red-700 hover:bg-red-100 disabled:opacity-60"
                  >
                    {deletingId === invitation.id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Trash2 size={18} />
                    )}
                    {deletingId === invitation.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-5 text-xl font-bold">Quick Access</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Link href="/profile" className="card flex items-center gap-4 p-6">
            <UserRound size={30} className="text-blue-600" />
            <div>
              <h3 className="font-semibold">My Profile</h3>
              <p className="text-sm text-slate-500">
                View and manage your profile
              </p>
            </div>
          </Link>

          <Link href="/roadmap" className="card flex items-center gap-4 p-6">
            <Map size={30} className="text-blue-600" />
            <div>
              <h3 className="font-semibold">Learning Roadmap</h3>
              <p className="text-sm text-slate-500">
                Explore your learning path
              </p>
            </div>
          </Link>

          {isMentor && (
            <Link
              href="/invitations"
              className="card flex items-center gap-4 p-6"
            >
              <Mail size={30} className="text-blue-600" />
              <div>
                <h3 className="font-semibold">Invite Students</h3>
                <p className="text-sm text-slate-500">
                  Create classroom invitations
                </p>
              </div>
            </Link>
          )}
        </div>
      </section>

      <section className="card mt-8 p-6">
        <h2 className="mb-5 text-lg font-bold">Account Information</h2>

        <div className="space-y-4 text-sm">
          <p>
            <strong>Name:</strong> {name}
          </p>
          <p>
            <strong>Email:</strong> {email || "Not available"}
          </p>
          <p>
            <strong>Role:</strong> {role}
          </p>
          <p className="break-all">
            <strong>Account ID:</strong> {profile?.id}
          </p>
        </div>
      </section>
    </main>
  );
}
