import { CalendarDays, Clock3, UserRound } from "lucide-react";
import type { Session } from "@/lib/types";
export default function SessionCard({session}:{session:Session}) {
 return <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-bold text-slate-800">{session.topic}</p><p className="mt-1 flex items-center gap-2 text-sm text-slate-500"><UserRound size={15}/>{session.mentor}</p></div><div className="flex flex-wrap gap-4 text-sm text-slate-500"><span className="flex items-center gap-1"><CalendarDays size={15}/>{session.date}</span><span className="flex items-center gap-1"><Clock3 size={15}/>{session.time}</span><span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">{session.status}</span></div></div>;
}
