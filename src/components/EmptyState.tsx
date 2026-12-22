import { Inbox } from "lucide-react";

export default function EmptyState({
  title = "Nothing here yet",
  description = "Your information will appear here when available.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
        <Inbox size={25} />
      </div>

      <h3 className="mt-4 font-bold text-slate-800">{title}</h3>

      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}
