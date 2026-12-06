import type { Metadata } from 'next';
import { Suspense } from 'react';
import LoginForm from '@/components/admin/LoginForm';
import { fetchSettings, SETTINGS_FALLBACK } from '@/lib/api/settings';

export const metadata: Metadata = {
  title: 'Admin Login — GSTU CSE',
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const s = await fetchSettings().catch(() => SETTINGS_FALLBACK);

  return (
    /* Explicit no-invert wrapper — prevents dark-mode filter from inverting this page */
    <main
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #1e1b4b 100%)',
        filter: 'none',
      }}
    >
      <div className="w-full max-w-md">

        {/* Logo + dept name */}
        <div className="flex flex-col items-center mb-8 text-center">
          {s.deptLogo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.deptLogo} alt={s.deptShortName}
              className="w-20 h-20 object-contain mb-4 rounded-2xl bg-white/10 p-2"/>
          ) : (
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-xl"
              style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </div>
          )}
          <h1 className="text-xl font-bold text-white mt-1">{s.deptShortName}</h1>
          <p className="text-sm text-indigo-200 mt-1">{s.universityShortName} · Admin Panel</p>
        </div>

        {/* Login card */}
        <div className="bg-white rounded-2xl shadow-2xl border border-white/10 p-8">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-sm text-slate-500 mt-1">Sign in to your admin account</p>
          </div>

          <Suspense fallback={
            <div className="flex items-center justify-center py-8">
              <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"/>
            </div>
          }>
            <LoginForm />
          </Suspense>
        </div>

        <p className="text-center text-xs text-indigo-200/60 mt-6">
          © {new Date().getFullYear()} {s.deptName}
        </p>
      </div>
    </main>
  );
}
