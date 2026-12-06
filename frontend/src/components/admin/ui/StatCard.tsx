import { cn } from '@/lib/utils/cn';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { value: string; positive: boolean };
  color?: 'blue' | 'emerald' | 'violet' | 'amber' | 'rose';
  href?: string;
}

// Reference image: icon with colored circle bg, label, big number, chevron right
const colorMap = {
  blue:    { iconBg: '#eff6ff', iconColor: '#2563eb', border: '#bfdbfe' },
  emerald: { iconBg: '#f0fdf4', iconColor: '#059669', border: '#a7f3d0' },
  violet:  { iconBg: '#f5f3ff', iconColor: '#7c3aed', border: '#ddd6fe' },
  amber:   { iconBg: '#fffbeb', iconColor: '#d97706', border: '#fde68a' },
  rose:    { iconBg: '#fff1f2', iconColor: '#e11d48', border: '#fecdd3' },
};

export default function StatCard({
  label,
  value,
  icon,
  trend,
  color = 'blue',
  href,
}: StatCardProps) {
  const c = colorMap[color];

  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-slate-100 p-5',
        'flex items-center gap-4',
        'shadow-sm hover:shadow-md transition-all duration-200',
        href && 'cursor-pointer hover:-translate-y-0.5',
      )}
    >
      {/* Colored icon circle */}
      <div style={{
        width: 48, height: 48, borderRadius: 12, flexShrink: 0,
        background: c.iconBg, border: `1px solid ${c.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: c.iconColor, fontSize: '1.35rem',
      }}>
        {icon}
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 500, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>
          {label}
        </p>
        <p style={{ fontSize: '1.6rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.1 }}>
          {value}
        </p>
        {trend && (
          <p style={{ fontSize: '0.72rem', fontWeight: 600, marginTop: 2, color: trend.positive ? '#059669' : '#e11d48' }}>
            {trend.positive ? '↑' : '↓'} {trend.value}
          </p>
        )}
      </div>

      {/* Chevron */}
      <svg style={{ width: 16, height: 16, color: '#cbd5e1', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
      </svg>
    </div>
  );
}
