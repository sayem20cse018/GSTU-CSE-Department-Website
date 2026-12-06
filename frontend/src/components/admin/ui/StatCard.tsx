interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { value: string; positive: boolean };
  color?: 'blue' | 'emerald' | 'violet' | 'amber' | 'rose';
}

const colorMap = {
  blue:    { bg: '#eff6ff', iconBg: '#3b82f6', text: '#1d4ed8', border: '#bfdbfe' },
  emerald: { bg: '#f0fdf4', iconBg: '#10b981', text: '#065f46', border: '#a7f3d0' },
  violet:  { bg: '#f5f3ff', iconBg: '#8b5cf6', text: '#5b21b6', border: '#ddd6fe' },
  amber:   { bg: '#fffbeb', iconBg: '#f59e0b', text: '#92400e', border: '#fde68a' },
  rose:    { bg: '#fff1f2', iconBg: '#f43f5e', text: '#be123c', border: '#fecdd3' },
};

export default function StatCard({
  label,
  value,
  icon,
  trend,
  color = 'blue',
}: StatCardProps) {
  const c = colorMap[color];

  return (
    <div
      className="flex items-start gap-4 p-5 rounded-2xl border transition-shadow hover:shadow-md"
      style={{ background: '#ffffff', borderColor: '#f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
    >
      {/* Icon circle */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: c.iconBg }}
      >
        <span className="block w-5 h-5 text-white">{icon}</span>
      </div>

      {/* Data */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900 mt-0.5 tabular-nums">{value}</p>
        {trend && (
          <span
            className="inline-flex items-center gap-1 text-xs font-semibold mt-1.5 px-2 py-0.5 rounded-full"
            style={trend.positive
              ? { background: '#f0fdf4', color: '#16a34a' }
              : { background: '#fff1f2', color: '#e11d48' }
            }
          >
            {trend.positive ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>
    </div>
  );
}
