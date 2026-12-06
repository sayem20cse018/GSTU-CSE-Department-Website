import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';

export const metadata: Metadata = { title: 'Admission Notice — GSTU CSE' };
export const dynamic = 'force-dynamic';

interface AttachmentItem { id: string; title: string; fileUrl: string; fileType: string }
interface AdmissionNotice {
  id: string;
  title: string;
  category: string;
  session?: string;
  description?: string;
  content?: string;
  externalUrl?: string;
  publishedAt: string;
  effectiveAt?: string;
  expiresAt?: string;
  isPinned: boolean;
  attachments: AttachmentItem[];
}

async function fetchNotices(): Promise<AdmissionNotice[]> {
  try {
    const api = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
    const r = await fetch(`${api}/admission/notices`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const d = (await r.json()) as { data?: AdmissionNotice[] } | AdmissionNotice[];
    return Array.isArray(d) ? d : (d.data ?? []);
  } catch {
    return [];
  }
}

const CATEGORY_LABEL: Record<string, string> = {
  general:  'General',
  ug:       'Undergraduate',
  graduate: 'Graduate',
  result:   'Result',
  merit:    'Merit List',
  fee:      'Fee',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-BD', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

export default async function AdmissionNoticePage() {
  const notices = await fetchNotices();

  return (
    <>
      <SectionHero
        tag="Admissions"
        title="Admission Notice"
        description="All official admission notices, circulars, and announcements from the department."
        icon="📢"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Notice' },
        ]}
      />

      <div className="bg-white section-py">
        <div className="container-custom max-w-4xl">
          {notices.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📢</span>
              </div>
              <h2 className="text-xl font-semibold text-slate-700 mb-2">No notices available</h2>
              <p className="text-slate-500 text-sm">
                Admission notices will appear here once published by the administration.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {notices.map(notice => (
                <div
                  key={notice.id}
                  className={`border rounded-xl overflow-hidden ${notice.isPinned ? 'border-amber-300 bg-amber-50' : 'border-slate-200 bg-white'}`}
                >
                  <div className="px-5 py-4">
                    <div className="flex flex-wrap items-start gap-3 mb-2">
                      {notice.isPinned && (
                        <span className="text-[10px] font-bold bg-amber-500 text-white px-2 py-0.5 rounded shrink-0">
                          PINNED
                        </span>
                      )}
                      <h3 className="font-semibold text-slate-900 flex-1 leading-snug">{notice.title}</h3>
                      <span className="text-xs font-medium px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-full shrink-0">
                        {CATEGORY_LABEL[notice.category] ?? notice.category}
                      </span>
                    </div>

                    {notice.description && (
                      <p className="text-sm text-slate-600 mb-3 leading-relaxed">{notice.description}</p>
                    )}
                    {notice.content && (
                      <p className="text-sm text-slate-600 mb-3 leading-relaxed whitespace-pre-line">{notice.content}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                      <span>Published: {formatDate(notice.publishedAt)}</span>
                      {notice.session && <span>Session: {notice.session}</span>}
                      {notice.effectiveAt && <span>Effective: {formatDate(notice.effectiveAt)}</span>}
                      {notice.expiresAt && <span>Expires: {formatDate(notice.expiresAt)}</span>}
                    </div>

                    {(notice.externalUrl || notice.attachments.length > 0) && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {notice.externalUrl && (
                          <a
                            href={notice.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                            </svg>
                            View Link
                          </a>
                        )}
                        {notice.attachments.map(att => (
                          <a
                            key={att.id}
                            href={att.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-lg text-xs font-semibold hover:bg-green-100 transition"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                            </svg>
                            {att.title}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
