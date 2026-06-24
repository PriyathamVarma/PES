interface Props {
  label: string;
  value: string | number;
  icon: React.ElementType;
  color?: string;
  trend?: string;
}

export default function StatsCard({ label, value, icon: Icon, color = "bg-emerald-50 text-emerald-700", trend }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${color}`}>
        <Icon className="h-6 w-6" />
      </span>
      <div>
        <p className="text-2xl font-bold text-stone-900">{value}</p>
        <p className="text-sm text-stone-500">{label}</p>
        {trend && <p className="mt-0.5 text-xs font-semibold text-emerald-600">{trend}</p>}
      </div>
    </div>
  );
}
