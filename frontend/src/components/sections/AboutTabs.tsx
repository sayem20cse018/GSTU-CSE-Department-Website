'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils/cn';
import type { ReactNode } from 'react';

interface Tab {
  id:      string;
  label:   string;
  icon:    ReactNode;
  content: string;
}

interface Props {
  tabs: Tab[];
  /** When true, renders with dark-background-friendly colours */
  dark?: boolean;
}

export default function AboutTabs({ tabs, dark = false }: Props) {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find(t => t.id === active) ?? tabs[0];

  return (
    <div>
      {/* Tab buttons */}
      <div
        className="flex gap-1 mb-5"
        style={{ borderBottom: dark ? '1px solid rgba(255,255,255,0.15)' : '1px solid #e2e8f0' }}
        role="tablist"
        aria-label="About sections"
      >
        {tabs.map(tab => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-t-lg -mb-px border-b-2 transition-all',
              active === tab.id
                ? dark
                  ? 'border-[#4ade80] text-[#4ade80] bg-white/5'
                  : 'text-blue-700 border-blue-700 bg-blue-50/50'
                : dark
                  ? 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50',
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab panel */}
      <div
        key={active}
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
        className="animate-[fadeIn_0.25s_ease]"
      >
        <div className="prose prose-sm max-w-none" style={{ color: dark ? 'rgba(203,213,225,0.85)' : undefined }}>
          {current.content.split('\n\n').map((para, i) => (
            <p
              key={i}
              className={cn(
                'leading-relaxed text-[0.9375rem] mb-3 last:mb-0 whitespace-pre-line',
                dark ? '' : 'text-slate-600',
              )}
              style={dark ? { color: 'rgba(203,213,225,0.85)' } : undefined}
            >
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
