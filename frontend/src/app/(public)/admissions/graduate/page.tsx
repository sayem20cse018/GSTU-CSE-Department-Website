import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';

export const metadata: Metadata = { title: 'Graduate Admission — GSTU CSE' };
export const dynamic = 'force-dynamic';

interface AttachmentItem { id: string; title: string; fileUrl: string; fileType: string }
interface GradProgram {
  id: string;
  programName: string;
  degreeType: string;
  session?: string;
  overview?: string;
  qualifications?: string;
  cgpaRequired?: string;
  prerequisites?: string;
  testInfo?: string;
  procedure?: string;
  documents?: string;
  instructions?: string;
  attachments: AttachmentItem[];
}

async function fetchGradPrograms(): Promise<GradProgram[]> {
  try {
    const api = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
    const r = await fetch(`${api}/admission/content/grad`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const d = (await r.json()) as { data?: GradProgram[] } | GradProgram[];
    return Array.isArray(d) ? d : (d.data ?? []);
  } catch {
    return [];
  }
}

const DEGREE_BADGE: Record<string, string> = {
  masters: 'bg-violet-100 text-violet-700 border-violet-200',
  phd:     'bg-emerald-100 text-emerald-700 border-emerald-200',
};

function InfoRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="mb-4">
      <h3 className="text-sm font-bold text-slate-700 mb-1">{label}</h3>
      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{value}</p>
    </div>
  );
}

export default async function GraduateAdmissionPage() {
  const programs = await fetchGradPrograms();

  return (
    <>
      <SectionHero
        tag="Admissions"
        title="Graduate Admission"
        description="MSc, MEngg, MPhil, and PhD programs in Computer Science and Engineering at GSTU."
        icon="🎓"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Graduate' },
        ]}
      />

      <div className="bg-white section-py">
        <div className="container-custom max-w-5xl">
          {programs.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h2 className="text-xl font-semibold text-slate-700 mb-2">No information available yet</h2>
              <p className="text-slate-500 text-sm">
                Graduate admission information will appear here once published by the administration.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {programs.map(prog => (
                <div
                  key={prog.id}
                  id={prog.id}
                  className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
                >
                  <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-3">
                    <h2 className="text-lg font-bold text-slate-900 flex-1">{prog.programName}</h2>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${DEGREE_BADGE[prog.degreeType] ?? 'bg-slate-100 text-slate-600 border-slate-200'}`}
                    >
                      {prog.degreeType.toUpperCase()}
                    </span>
                    {prog.session && (
                      <span className="text-xs text-slate-500">Session: {prog.session}</span>
                    )}
                  </div>

                  <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-2 gap-x-10">
                    <InfoRow label="Overview" value={prog.overview} />
                    <InfoRow label="Eligibility / Qualifications" value={prog.qualifications} />
                    <InfoRow label="Minimum CGPA Required" value={prog.cgpaRequired} />
                    <InfoRow label="Prerequisites" value={prog.prerequisites} />
                    <InfoRow label="Admission Test" value={prog.testInfo} />
                    <InfoRow label="Application Procedure" value={prog.procedure} />
                    <InfoRow label="Required Documents" value={prog.documents} />
                    <InfoRow label="Special Instructions" value={prog.instructions} />
                  </div>

                  {prog.attachments.length > 0 && (
                    <div className="px-6 pb-5 flex flex-wrap gap-3">
                      {prog.attachments.map(att => (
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
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
