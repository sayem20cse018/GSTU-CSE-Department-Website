import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';

export const metadata: Metadata = { title: 'Admission Requirements — GSTU CSE' };
export const dynamic = 'force-dynamic';

interface AttachmentItem { id: string; title: string; fileUrl: string; fileType: string }
interface Requirement {
  id: string;
  level: string;
  heading: string;
  content: string;
  sortOrder: number;
  attachments: AttachmentItem[];
}

async function fetchRequirements(): Promise<Requirement[]> {
  try {
    const api = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
    const r = await fetch(`${api}/admission/requirements`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const d = (await r.json()) as { data?: Requirement[] } | Requirement[];
    return Array.isArray(d) ? d : (d.data ?? []);
  } catch {
    return [];
  }
}

const LEVEL_LABEL: Record<string, string> = {
  undergraduate: 'Undergraduate',
  graduate: 'Graduate',
};

export default async function AdmissionRequirementsPage() {
  const requirements = await fetchRequirements();

  // Group by level
  const groups = requirements.reduce<Record<string, Requirement[]>>((acc, req) => {
    const key = req.level ?? 'general';
    if (!acc[key]) acc[key] = [];
    acc[key].push(req);
    return acc;
  }, {});

  const levelOrder = ['undergraduate', 'graduate'];
  const orderedKeys = [
    ...levelOrder.filter(k => groups[k]),
    ...Object.keys(groups).filter(k => !levelOrder.includes(k)),
  ];

  return (
    <>
      <SectionHero
        tag="Admissions"
        title="Admission Requirements"
        description="Academic and document requirements for all programs offered by the CSE department."
        icon="📋"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Requirements' },
        ]}
      />

      <div className="bg-white section-py">
        <div className="container-custom max-w-4xl">
          {requirements.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📋</span>
              </div>
              <h2 className="text-xl font-semibold text-slate-700 mb-2">No requirements published yet</h2>
              <p className="text-slate-500 text-sm">
                Admission requirements will appear here once published by the administration.
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {orderedKeys.map(level => (
                <section key={level}>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b-2 border-green-200">
                    {LEVEL_LABEL[level] ?? level.charAt(0).toUpperCase() + level.slice(1)} Requirements
                  </h2>
                  <div className="space-y-6">
                    {groups[level].map(req => (
                      <div key={req.id} className="border border-slate-200 rounded-xl p-5">
                        <h3 className="font-bold text-slate-900 mb-3">{req.heading}</h3>
                        <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                          {req.content}
                        </div>
                        {req.attachments.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {req.attachments.map(att => (
                              <a
                                key={att.id}
                                href={att.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-semibold hover:bg-blue-100 transition"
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
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
