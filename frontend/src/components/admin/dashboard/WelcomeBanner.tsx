'use client';
import { useAuth } from '@/context/AuthContext';

// All logic preserved exactly — only visual presentation changed
const ROLE_LABEL: Record<string, string> = {
  super_admin: 'Super Admin',
  admin:       'Admin',
  editor:      'Editor',
};

const ROLE_BADGE: Record<string, { bg: string; color: string }> = {
  super_admin: { bg: '#fef2f2', color: '#dc2626' },
  admin:       { bg: '#eff6ff', color: '#2563eb' },
  editor:      { bg: '#f8fafc', color: '#64748b' },
};

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatDate() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export default function WelcomeBanner() {
  const { admin, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px' }}>
        <div style={{ height: 28, background: '#f1f5f9', borderRadius: 6, width: '30%', marginBottom: 8 }}/>
        <div style={{ height: 16, background: '#f8fafc', borderRadius: 6, width: '50%' }}/>
      </div>
    );
  }

  if (!admin) return null;

  const roleLabel = ROLE_LABEL[admin.role] ?? admin.role;
  const roleBadge = ROLE_BADGE[admin.role] ?? ROLE_BADGE.editor;

  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: 16,
      padding: '20px 24px',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 16,
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    }}>
      {/* Left: title + subtitle */}
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#0f172a', margin: 0, lineHeight: 1.2 }}>
          Dashboard
        </h1>
        <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: 4 }}>
          {greeting()}, <strong style={{ color: '#1e293b' }}>{admin.name}</strong> — Welcome to GSTU CSE Department Admin Panel
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px',
            borderRadius: 999, background: roleBadge.bg, color: roleBadge.color,
          }}>
            {roleLabel}
          </span>
          {admin.lastLoginAt && (
            <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
              Last login: {new Date(admin.lastLoginAt).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* Right: date pill + action buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        {/* Date pill */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '7px 14px', borderRadius: 8,
          background: '#f8fafc', border: '1px solid #e2e8f0',
          fontSize: '0.78rem', fontWeight: 600, color: '#475569',
        }}>
          <svg style={{ width: 14, height: 14, color: '#2563eb' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          <span className="hidden sm:inline">{formatDate()}</span>
        </div>

        <a href="/" target="_blank" rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '7px 14px', borderRadius: 8,
            background: '#f8fafc', border: '1px solid #e2e8f0',
            fontSize: '0.78rem', fontWeight: 600, color: '#475569',
            textDecoration: 'none',
          }}>
          <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
          View Site
        </a>

        <a href="/admin/settings"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '7px 14px', borderRadius: 8,
            background: '#2563EB', border: '1px solid #2563EB',
            fontSize: '0.78rem', fontWeight: 600, color: '#fff',
            textDecoration: 'none',
          }}>
          <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
          Settings
        </a>
      </div>
    </div>
  );
}
