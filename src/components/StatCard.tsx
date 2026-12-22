import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
}

export default function StatCard({
  label,
  value,
  detail,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="card flex items-center justify-between p-5">
      <div>
        <p className="text-sm text-gray-500">{label}</p>

        <h3 className="mt-2 text-2xl font-bold text-gray-900">{value}</h3>

        <p className="mt-1 text-sm text-gray-500">{detail}</p>
      </div>

      <div className="rounded-xl bg-blue-100 p-3">
        <Icon className="h-6 w-6 text-blue-600" />
      </div>
    </div>
  );
}
