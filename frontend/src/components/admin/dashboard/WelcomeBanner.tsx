'use client';
import { useAuth } from '@/context/AuthContext';

const ROLE_LABEL: Record<string, string> = {
  super_admin: 'Super Admin',
  admin:       'Admin',
  editor:      'Editor',
};

const ROLE_COLOR: Record<string, string> = {
  super_admin: 'bg-rose-100 text-rose-700 border-rose-200',
  admin:       'bg-blue-100 text-blue-700 border-blue-200',
  editor:      'bg-slate-100 text-slate-600 border-slate-200',
};

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function WelcomeBanner() {
  const { admin, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="rounded-2xl bg-white border border-slate-100 p-6 animate-pulse shadow-sm">
        <div className="h-6 bg-slate-100 rounded w-1/3 mb-2" />
        <div className="h-4 bg-slate-50 rounded w-1/2" />
      </div>
    );
  }

  if (!admin) return null;

  const roleLabel = ROLE_LABEL[admin.role] ?? admin.role;
  const roleStyle = ROLE_COLOR[admin.role] ?? ROLE_COLOR.editor;

  return (
    <div
      className="rounded-2xl bg-white border border-slate-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
    >
      {/* Left — greeting */}
      <div>
        <p className="text-sm font-medium text-slate-500">{greeting()},</p>
        <h2 className="text-2xl font-bold text-slate-900 mt-0.5">{admin.name}</h2>
        <p className="text-sm text-slate-500 mt-1">
          Here&apos;s what&apos;s happening with GSTU CSE Department today.
        </p>
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${roleStyle}`}>
            {roleLabel}
          </span>
          {admin.lastLoginAt && (
            <span className="text-slate-400 text-[11px]">
              Last login: {new Date(admin.lastLoginAt).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* Right — date pill + action links */}
      <div className="flex flex-col items-start sm:items-end gap-3 shrink-0">
        {/* Date pill */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
        >
          <svg className="w-4 h-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {formatDate()}
        </div>

        {/* Quick links */}
        <div className="flex gap-2 flex-wrap justify-end">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            View Site
          </a>
          <a
            href="/admin/settings"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </a>
        </div>
      </div>
    </div>
  );
}
