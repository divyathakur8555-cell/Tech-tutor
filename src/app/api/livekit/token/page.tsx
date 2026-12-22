"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Video,
  Loader2,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

export default function AcceptInvitationPage() {
  const params = useParams();
  const router = useRouter();

  const token = params.token as string;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function acceptInvitation() {
    setLoading(true);
    setError("");
    setMessage("");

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

      if (!result.roomName) {
        throw new Error("Classroom information was not returned.");
      }

      setMessage("Invitation accepted! Opening classroom...");

      router.push(`/session?room=${encodeURIComponent(result.roomName)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container-page min-h-screen py-12">
      <div className="mx-auto max-w-xl">
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:underline"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="card p-8">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <Video size={32} />
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900">
            Classroom Invitation
          </h1>

          <p className="mt-3 text-slate-600">
            You have received an invitation to join a TechTutor classroom.
            Accept the invitation to enter your classroom.
          </p>

          <div className="mt-6 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-700">
              Invitation status
            </p>

            <p className="mt-1 text-sm text-slate-500">Ready to accept</p>
          </div>

          {error && (
            <div className="mt-5 flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} className="shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {message && (
            <div className="mt-5 flex gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700">
              <CheckCircle size={20} className="shrink-0" />
              <p>{message}</p>
            </div>
          )}

          <button
            type="button"
            onClick={acceptInvitation}
            disabled={loading || !token}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Accepting Invitation...
              </>
            ) : (
              <>
                <Video size={20} />
                Accept Invitation
              </>
            )}
          </button>

          <p className="mt-5 text-center text-xs text-slate-500">
            You must sign in using the email address to which this invitation
            was sent.
          </p>
        </div>
      </div>
    </main>
  );
}
