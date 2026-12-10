import type { LucideIcon } from "lucide-react";
export default function StatCard({label,value,detail,icon:Icon}:{label:string;value:string;detail:string;icon:LucideIcon}) {
 return <div className="card p-5"><div className="mb-4 flex items-center justify-between"><p className="text-sm font-semibold text-slate-500">{label}</p><span className="rounded-xl bg-skywash p-2 text-ocean"><Icon size={19}/></span></div><p className="text-3xl font-extrabold text-forest">{value}</p><p className="mt-1 text-sm text-slate-500">{detail}</p></div>;
}
