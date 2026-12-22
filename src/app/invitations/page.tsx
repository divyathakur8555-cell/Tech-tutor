"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  Mail,
  Copy,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

export default function InvitationsPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [invitationLink, setInvitationLink] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function createInvitation(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");
    setInvitationLink("");

    try {
      const response = await fetch("/api/invitations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentEmail: email.trim().toLowerCase(),
        }),
      });

      // Safely read the response, even if the server returns HTML.
      const responseText = await response.text();

      let result: any;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(
          "The server returned an invalid response. Check the VS Code terminal for API errors.",
        );
      }

      if (!response.ok) {
        throw new Error(
          result.error || result.details || "Unable to create invitation.",
        );
      }

      // Support the response formats used by the invitation API.
      const link =
        result.invitationUrl ||
        result.invitationLink ||
        result.link ||
        result.invitation?.invitationUrl ||
        result.invitation?.invitationLink ||
        result.invitation?.link;

      if (!link || typeof link !== "string") {
        console.error("Invitation API response:", result);

        throw new Error(
          "Invitation link was not returned by the server. Check the API response in the console.",
        );
      }

      setInvitationLink(link);
      setMessage("Invitation created successfully!");
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function copyInvitation() {
    try {
      await navigator.clipboard.writeText(invitationLink);
      setError("");
      setMessage("Invitation link copied successfully!");
    } catch {
      setError("Could not copy the link. Please copy it manually.");
    }
  }

  return (
    <main className="container-page min-h-screen py-12">
      <Link
        href="/dashboard"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:underline"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      <div className="mx-auto max-w-2xl">
        <div className="card p-8">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <Mail size={30} />
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900">
            Invite Students
          </h1>

          <p className="mt-2 text-slate-600">
            Create a classroom invitation for a student. The invitation link
            will be valid for 24 hours.
          </p>

          <form onSubmit={createInvitation} className="mt-8">
            <label
              htmlFor="studentEmail"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Student Email Address
            </label>

            <input
              id="studentEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />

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
              type="submit"
              disabled={loading || !email.trim()}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Creating Invitation...
                </>
              ) : (
                <>
                  <Send size={19} />
                  Create Invitation
                </>
              )}
            </button>
          </form>

          {invitationLink && (
            <div className="mt-8 rounded-xl border border-green-200 bg-green-50 p-5">
              <h2 className="font-bold text-green-800">Invitation Created!</h2>

              <p className="mt-3 break-all text-sm text-green-700">
                {invitationLink}
              </p>

              <button
                type="button"
                onClick={copyInvitation}
                className="mt-4 flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
              >
                <Copy size={18} />
                Copy Invitation Link
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
