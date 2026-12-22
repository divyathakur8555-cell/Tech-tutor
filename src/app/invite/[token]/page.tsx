"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  GraduationCap,
  CheckCircle,
  AlertCircle,
  Loader2,
  Video,
} from "lucide-react";

export default function AcceptInvitationPage() {
  const params = useParams();
  const router = useRouter();

  const token = String(params.token || "");

  const [loading, setLoading] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [roomName, setRoomName] = useState("");
  const [error, setError] = useState("");

  async function acceptInvitation() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/invitations/accept", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to accept invitation.");
      }

      setRoomName(result.roomName);
      setAccepted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function joinClassroom() {
    router.push(`/session?room=${encodeURIComponent(roomName)}`);
  }

  return (
    <main className="container-page flex min-h-[75vh] items-center justify-center py-12">
      <div className="card w-full max-w-lg p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
          <GraduationCap size={36} />
        </div>

        <h1 className="mt-5 text-2xl font-bold text-slate-900">
          TechTutor Classroom Invitation
        </h1>

        {!accepted ? (
          <>
            <p className="mt-3 text-slate-600">
              You've been invited to join an online learning session. Sign in
              using the email address that received this invitation.
            </p>

            {error && (
              <div className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-left text-sm text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={acceptInvitation}
              disabled={loading || !token}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <CheckCircle className="h-5 w-5" />
              )}

              {loading ? "Accepting..." : "Accept Invitation"}
            </button>

            <p className="mt-4 text-sm text-slate-500">
              Not signed in?{" "}
              <Link
                href="/login"
                className="font-semibold text-sky-700 hover:underline"
              >
                Login
              </Link>{" "}
              and then reopen this invitation link.
            </p>
          </>
        ) : (
          <>
            <div className="mt-5 flex items-center justify-center gap-2 text-green-700">
              <CheckCircle size={22} />
              <span className="font-semibold">Invitation accepted!</span>
            </div>

            <p className="mt-3 text-slate-600">
              Your classroom is ready. Select the button below to continue to
              your online session.
            </p>

            <button
              type="button"
              onClick={joinClassroom}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700"
            >
              <Video size={20} />
              Join Classroom
            </button>
          </>
        )}

        <Link
          href="/dashboard"
          className="mt-6 inline-block text-sm font-semibold text-slate-500 hover:text-sky-700"
        >
          Return to Dashboard
        </Link>
      </div>
    </main>
  );
}
