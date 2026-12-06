import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';

export const metadata: Metadata = { title: 'Undergraduate Admission — GSTU CSE' };
export const dynamic = 'force-dynamic';

interface AttachmentItem { id: string; title: string; fileUrl: string; fileType: string }
interface UGSection {
  id: string;
  title: string;
  content: string;
  sectionKey: string;
  attachments: AttachmentItem[];
}

async function fetchUGContent(): Promise<UGSection[]> {
  try {
    const api = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
    const r = await fetch(`${api}/admission/content/ug`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const d = (await r.json()) as { data?: UGSection[] } | UGSection[];
    return Array.isArray(d) ? d : (d.data ?? []);
  } catch {
    return [];
  }
}

export default async function UndergraduateAdmissionPage() {
  const sections = await fetchUGContent();

  return (
    <>
      <SectionHero
        tag="Admissions"
        title="Undergraduate Admission"
        description="Bachelor of Science (Honors) in Computer Science and Engineering at GSTU."
        icon="🎓"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Undergraduate' },
        ]}
      />

      <div className="bg-white section-py">
        <div className="container-custom max-w-4xl">
          {sections.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📋</span>
              </div>
              <h2 className="text-xl font-semibold text-slate-700 mb-2">No information available yet</h2>
              <p className="text-slate-500 text-sm">
                Undergraduate admission information will appear here once published by the administration.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {sections.map(section => (
                <section key={section.id} id={section.sectionKey}>
                  <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                    {section.title}
                  </h2>
                  <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                  {section.attachments.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {section.attachments.map(att => (
                        <a
                          key={att.id}
                          href={att.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-sm font-medium hover:bg-blue-100 transition"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                          </svg>
                          {att.title}
                        </a>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
