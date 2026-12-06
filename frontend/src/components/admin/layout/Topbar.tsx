'use client';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useAdminPage } from '@/context/AdminPageContext';
import { useTheme } from '@/context/ThemeContext';
import { NAV_GROUPS } from './nav-items';

interface TopbarProps { onMenuClick: () => void; }

function useBreadcrumb() {
  const pathname = usePathname();
  for (const group of NAV_GROUPS) {
    for (const item of group.items) {
      const itemPath = item.href.split('?')[0];
      if (pathname === itemPath || pathname.startsWith(itemPath + '/')) {
        return { group: group.group, label: item.label };
      }
    }
  }
  return null;
}

const ROLE_BADGE: Record<string, { bg: string; color: string }> = {
  super_admin: { bg: '#fef2f2', color: '#dc2626' },
  admin:       { bg: '#eff6ff', color: '#2563eb' },
  editor:      { bg: '#f8fafc', color: '#64748b' },
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { admin, logout } = useAuth();
  const { pageTitle }     = useAdminPage();
  const router            = useRouter();
  const breadcrumb        = useBreadcrumb();
  const { theme, toggleTheme } = useTheme();

  async function handleLogout() {
    await logout();
    router.push('/admin/login');
    router.refresh();
  }

  const initial   = admin?.name?.charAt(0).toUpperCase() ?? 'A';
  const roleLabel = admin?.role?.replace(/_/g, ' ') ?? '';
  const roleBadge = ROLE_BADGE[admin?.role ?? ''] ?? ROLE_BADGE.editor;

  return (
    <header style={{
      height: 60, display: 'flex', alignItems: 'center', gap: 12,
      padding: '0 24px', flexShrink: 0,
      background: '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    }}>
      {/* Hamburger — mobile only */}
      <button onClick={onMenuClick} className="lg:hidden"
        style={{ padding: 6, borderRadius: 8, color: '#475569', background: 'none', border: 'none', cursor: 'pointer' }}
        aria-label="Open menu">
        <svg style={{ width: 20, height: 20 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1, minWidth: 0, fontSize: '0.8rem' }}>
        {/* Home icon */}
        <svg style={{ width: 14, height: 14, color: '#94a3b8', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
        </svg>
        <span style={{ color: '#94a3b8' }}>Admin</span>
        {breadcrumb && (
          <>
            <svg style={{ width: 12, height: 12, color: '#cbd5e1', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
            <span style={{ color: '#94a3b8' }} className="hidden sm:inline">{breadcrumb.group}</span>
            <svg style={{ width: 12, height: 12, color: '#cbd5e1', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24" className="hidden sm:block">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </>
        )}
        <span style={{ color: '#1e293b', fontWeight: 600 }}>{pageTitle}</span>
      </div>

      {/* Right actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        {/* Search placeholder */}
        <div className="hidden md:flex" style={{
          alignItems: 'center', gap: 8,
          background: '#f8fafc', border: '1px solid #e2e8f0',
          borderRadius: 8, padding: '6px 12px', width: 200,
        }}>
          <svg style={{ width: 14, height: 14, color: '#94a3b8', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"/>
          </svg>
          <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Search anything…</span>
        </div>

        {/* Theme toggle */}
        <button onClick={toggleTheme}
          style={{ padding: 7, borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0', cursor: 'pointer', color: '#475569' }}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'} aria-label="Toggle theme">
          {theme === 'dark' ? (
            <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
          ) : (
            <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
          )}
        </button>

        {/* View site */}
        <Link href="/" target="_blank" rel="noopener noreferrer" className="hidden sm:flex"
          style={{
            alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 600,
            padding: '6px 12px', borderRadius: 8, background: '#f8fafc',
            border: '1px solid #e2e8f0', color: '#475569', textDecoration: 'none',
            display: 'flex',
          }}>
          <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
          View Site
        </Link>

        {/* Divider */}
        <div style={{ width: 1, height: 20, background: '#e2e8f0' }} className="hidden sm:block"/>

        {/* Admin user */}
        {admin && (
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
              background: '#2563EB', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '0.78rem', fontWeight: 700, color: '#fff',
            }}>
              {initial}
            </div>
            <div>
              <p style={{ fontSize: '0.78rem', fontWeight: 600, color: '#1e293b', lineHeight: 1.2 }}>{admin.name}</p>
              <span style={{
                fontSize: '0.65rem', fontWeight: 700, padding: '1px 6px',
                borderRadius: 4, background: roleBadge.bg, color: roleBadge.color,
                textTransform: 'capitalize', display: 'inline-block',
              }}>
                {roleLabel}
              </span>
            </div>
          </div>
        )}

        {/* Logout */}
        <button onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            fontSize: '0.78rem', fontWeight: 600, padding: '6px 12px',
            borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0',
            color: '#475569', cursor: 'pointer',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.color = '#dc2626'; e.currentTarget.style.borderColor = '#fecaca'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
          title="Logout">
          <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
          </svg>
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
