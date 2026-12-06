import Link from 'next/link';

const ACTIONS = [
  { label: 'Add Faculty',     href: '/admin/faculty',      icon: '👨‍🏫', color: '#3b82f6', bg: '#eff6ff' },
  { label: 'Post Notice',     href: '/admin/notices',      icon: '🔔',  color: '#8b5cf6', bg: '#f5f3ff' },
  { label: 'Write News',      href: '/admin/news',         icon: '📰',  color: '#10b981', bg: '#f0fdf4' },
  { label: 'Add Event',       href: '/admin/events',       icon: '📅',  color: '#f59e0b', bg: '#fffbeb' },
  { label: 'Add Achievement', href: '/admin/achievements', icon: '🏆',  color: '#3b82f6', bg: '#eff6ff' },
  { label: 'Manage Clubs',    href: '/admin/clubs',        icon: '🤝',  color: '#8b5cf6', bg: '#f5f3ff' },
  { label: 'Hero Slides',     href: '/admin/hero-slides',  icon: '🖼️',  color: '#10b981', bg: '#f0fdf4' },
  { label: 'Site Settings',   href: '/admin/settings',     icon: '⚙️',  color: '#f59e0b', bg: '#fffbeb' },
];

export default function QuickActions() {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-100 p-5"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
    >
      <div className="flex items-center gap-2.5 mb-4">
        <div
          className="w-1 h-5 rounded-full shrink-0"
          style={{ background: 'linear-gradient(180deg, #6366f1, #4f46e5)' }}
          aria-hidden="true"
        />
        <h3 className="text-sm font-bold text-slate-800">Quick Actions</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ACTIONS.map(a => (
          <Link
            key={a.label}
            href={a.href}
            className="group flex flex-col items-center gap-2.5 p-4 rounded-xl border border-slate-100 bg-white text-center transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
            style={{ '--hover-border': a.color } as React.CSSProperties}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = a.color;
              e.currentTarget.style.background = a.bg;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#f1f5f9';
              e.currentTarget.style.background = '#ffffff';
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-transform duration-200 group-hover:scale-110"
              style={{ background: a.bg }}
            >
              {a.icon}
            </div>
            <span className="text-xs font-semibold text-slate-700 group-hover:text-slate-900 transition-colors leading-tight">
              {a.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
