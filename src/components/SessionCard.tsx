"use client";

import { CalendarDays, Clock, UserRound } from "lucide-react";
import type { Session } from "@/lib/types";

type SessionCardProps = {
  session: Session;
};

export default function SessionCard({ session }: SessionCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{session.topic}</h3>

          <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
            <UserRound size={15} />
            {session.mentor}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            session.status === "Upcoming"
              ? "bg-sky-100 text-sky-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {session.status}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-500">
        <span className="flex items-center gap-2">
          <CalendarDays size={16} />
          {session.date}
        </span>

        <span className="flex items-center gap-2">
          <Clock size={16} />
          {session.time}
        </span>
      </div>
    </div>
  );
}
