'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { NAV_GROUPS } from './nav-items';
import { cn } from '@/lib/utils/cn';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  accent?: string;
}

/** Fetch dept name + logo from settings (cached in module scope) */
let _cachedBrand: { name: string; logo: string } | null = null;
async function fetchBrand() {
  if (_cachedBrand) return _cachedBrand;
  try {
    const r = await fetch('/api/public/settings', { cache: 'no-store' });
    if (!r.ok) return null;
    const d = await r.json() as { data?: { deptShortName?: string; universityShortName?: string; deptLogo?: string } };
    const s = d.data;
    _cachedBrand = { name: s?.deptShortName ?? 'CSE Dept.', logo: s?.deptLogo ?? '' };
    return _cachedBrand;
  } catch { return null; }
}

const SB = '#172554';          // sidebar bg
const SB_ACTIVE = '#2563EB';   // active item blue
const SB_FG = '#cbd5e1';       // default text
const SB_FG_MUT = '#64748b';   // group label text
const SB_HOVER = '#1e3a8a';    // hover bg
const SB_BORDER = 'rgba(255,255,255,0.07)';

export default function Sidebar({ isOpen, onClose, accent = '#2563EB' }: SidebarProps) {
  const pathname     = usePathname();
  const searchParams = useSearchParams();
  const { admin, hasPermission } = useAuth();
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [brand, setBrand] = useState<{ name: string; logo: string } | null>(null);

  useEffect(() => {
    fetchBrand().then(b => { if (b) setBrand(b); });
  }, []);

  function toggle(group: string) {
    setCollapsed(prev => {
      const next = new Set(prev);
      if (next.has(group)) { next.delete(group); } else { next.add(group); }
      return next;
    });
  }

  function isItemActive(href: string): boolean {
    const [hrefPath, hrefQuery] = href.split('?');
    if (hrefQuery) {
      if (pathname !== hrefPath) return false;
      const hrefParams = new URLSearchParams(hrefQuery);
      for (const [key, val] of hrefParams.entries()) {
        if (searchParams.get(key) !== val) return false;
      }
      return true;
    }
    if (href === '/admin/dashboard') return pathname === href;
    if (pathname === hrefPath) return true;
    const group = NAV_GROUPS.find(g => g.items.some(i => i.href.split('?')[0] === hrefPath));
    if (group) {
      const hasSiblingWithLongerPath = group.items.some(item => {
        const sibPath = item.href.split('?')[0];
        return sibPath !== hrefPath && sibPath.startsWith(hrefPath + '/');
      });
      if (hasSiblingWithLongerPath) return pathname === hrefPath;
    }
    return pathname.startsWith(hrefPath + '/');
  }

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose} aria-hidden="true"/>
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 z-30 h-full flex flex-col transition-transform duration-300',
          'lg:translate-x-0 lg:static lg:z-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        style={{ width: '240px', background: SB, borderRight: `1px solid ${SB_BORDER}` }}
      >
        {/* ── Brand ── */}
        <div style={{ borderBottom: `1px solid ${SB_BORDER}`, padding: '16px 16px 14px' }}>
          <div className="flex items-center gap-3">
            <div style={{
              width: 40, height: 40, borderRadius: 10, flexShrink: 0, overflow: 'hidden',
              background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(255,255,255,0.15)',
            }}>
              {brand?.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brand.logo} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 3 }}/>
              ) : (
                <svg style={{ width: 20, height: 20, color: '#93c5fd' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {brand?.name ?? 'GSTU CSE'}
              </p>
              <p style={{ color: '#93c5fd', fontSize: '0.7rem', marginTop: 2, fontWeight: 500 }}>Admin Panel</p>
            </div>
            <button onClick={onClose} className="lg:hidden" style={{ color: SB_FG, padding: 4 }} aria-label="Close menu">
              <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ── Nav ── */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
          {NAV_GROUPS.map(group => {
            const visible = group.items.filter(item =>
              item.permission ? hasPermission(item.permission) : true
            );
            if (!visible.length) return null;
            const isCollapsed = collapsed.has(group.group);

            return (
              <div key={group.group} style={{ marginBottom: 4 }}>
                {/* Group label */}
                <button
                  onClick={() => toggle(group.group)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '6px 12px', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer',
                    color: SB_FG_MUT, fontSize: '0.65rem', fontWeight: 700,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                  }}
                >
                  {group.group}
                  <svg style={{ width: 10, height: 10, transform: isCollapsed ? 'rotate(-90deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>

                {!isCollapsed && (
                  <ul style={{ listStyle: 'none', margin: '2px 0 0', padding: 0 }}>
                    {visible.map(item => {
                      const active = isItemActive(item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={onClose}
                            className={cn('flex items-center gap-2.5 text-sm transition-all duration-150')}
                            style={{
                              padding: '8px 12px',
                              borderRadius: 8,
                              marginBottom: 1,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 10,
                              fontSize: '0.84rem',
                              fontWeight: active ? 600 : 400,
                              color: active ? '#fff' : SB_FG,
                              background: active ? SB_ACTIVE : 'transparent',
                              textDecoration: 'none',
                            }}
                            onMouseEnter={e => {
                              if (!active) {
                                e.currentTarget.style.background = SB_HOVER;
                                e.currentTarget.style.color = '#fff';
                              }
                            }}
                            onMouseLeave={e => {
                              if (!active) {
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.color = SB_FG;
                              }
                            }}
                          >
                            <svg style={{ width: 16, height: 16, flexShrink: 0, color: active ? '#fff' : '#94a3b8' }}
                              fill="none" stroke="currentColor" viewBox="0 0 24 24"
                              strokeWidth={active ? 2.2 : 1.75} aria-hidden="true">
                              {item.icon.split(' M').map((part, i) => (
                                <path key={i} strokeLinecap="round" strokeLinejoin="round"
                                  d={i === 0 ? part : 'M' + part}/>
                              ))}
                            </svg>
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {item.label}
                            </span>
                            {item.badge && (
                              <span style={{
                                marginLeft: 'auto', fontSize: '0.6rem', fontWeight: 700,
                                background: '#ef4444', color: '#fff',
                                padding: '1px 6px', borderRadius: 999, flexShrink: 0,
                              }}>
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* ── Footer ── */}
        <div style={{ borderTop: `1px solid ${SB_BORDER}`, padding: '12px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
              background: '#2563EB', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#fff',
            }}>
              {admin?.name?.charAt(0).toUpperCase() ?? 'A'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {admin?.name ?? 'Admin'}
              </p>
              <p style={{ color: SB_FG_MUT, fontSize: '0.68rem', textTransform: 'capitalize' }}>
                {admin?.role?.replace('_', ' ') ?? 'administrator'}
              </p>
            </div>
            <Link href="/admin/settings" title="Settings"
              style={{ color: SB_FG_MUT, padding: 4, borderRadius: 6, flexShrink: 0 }}>
              <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
