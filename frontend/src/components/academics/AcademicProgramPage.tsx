/**
 * Shared server component for all 4 academic program pages.
 * Fetches program + published sections from the backend.
 * Shows ONLY content that the admin has published — no hardcoded fallbacks.
 */
import Link from 'next/link';

const API = () =>
  process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

interface Program {
  id: string;
  name: string;
  degree: string;
  duration: string;
  totalCredits: number;
  description: string;
  objectives: string;
  eligibility: string;
  highlights: string[];
  admissionRequirements: { label: string; value: string }[];
  careerOpportunities: { title: string; description?: string }[];
  tuitionFee?: string;
  totalSeats?: number;
  brochureUrl?: string;
  isActive: boolean;
}

interface Section {
  id: string;
  sectionKey: string;
  title: string;
  content: string;
  sortOrder: number;
  isPublished: boolean;
  attachments: { id: string; title: string; fileUrl: string; fileType: string }[];
}

interface Term {
  id: string;
  label: string;
  termKey: string;
  sortOrder: number;
  termCourses: {
    id: string;
    category: string;
    sortOrder: number;
    course: {
      id: string;
      code: string;
      title: string;
      credits: number;
      type: string;
      syllabusUrl?: string;
    };
  }[];
}

async function fetchProgram(degree: string): Promise<Program | null> {
  try {
    const r = await fetch(`${API()}/academics/programs/${degree}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return null;
    const d = await r.json() as { data?: Program } | Program;
    return ('data' in d && d.data) ? d.data : (d as Program);
  } catch { return null; }
}

async function fetchSections(programId: string): Promise<Section[]> {
  try {
    const r = await fetch(`${API()}/academics/programs/${programId}/sections`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const d = await r.json() as { data?: Section[] } | Section[];
    return Array.isArray(d) ? d : ((d as { data?: Section[] }).data ?? []);
  } catch { return []; }
}

async function fetchTerms(programId: string): Promise<Term[]> {
  try {
    const r = await fetch(`${API()}/academics/programs/${programId}/terms`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const d = await r.json() as { data?: Term[] } | Term[];
    return Array.isArray(d) ? d : ((d as { data?: Term[] }).data ?? []);
  } catch { return []; }
}

function DocumentCard({ doc }: { doc: { id: string; title: string; fileUrl: string; fileType: string } }) {
  return (
    <a
      href={doc.fileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-sm font-medium hover:bg-blue-100 transition"
    >
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z"/>
      </svg>
      {doc.title}
    </a>
  );
}

function SectionBlock({ section }: { section: Section }) {
  return (
    <section id={section.sectionKey} className="scroll-mt-20">
      <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-blue-100">
        {section.title}
      </h2>
      {section.content && (
        <div className="text-slate-600 leading-relaxed whitespace-pre-line mb-4">
          {section.content}
        </div>
      )}
      {section.attachments.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-4">
          {section.attachments.map(a => <DocumentCard key={a.id} doc={a} />)}
        </div>
      )}
    </section>
  );
}

function TermsTable({ terms }: { terms: Term[] }) {
  if (!terms.length) return null;

  const CATEGORY_COLORS: Record<string, string> = {
    'Major Theory':     'bg-blue-100 text-blue-700',
    'Non-Major Theory': 'bg-slate-100 text-slate-600',
    'Major Lab':        'bg-emerald-100 text-emerald-700',
    'Non-Major Lab':    'bg-teal-100 text-teal-700',
    'Project':          'bg-violet-100 text-violet-700',
    'Thesis':           'bg-purple-100 text-purple-700',
    'Research':         'bg-indigo-100 text-indigo-700',
    'Seminar':          'bg-amber-100 text-amber-700',
    'Internship':       'bg-orange-100 text-orange-700',
    'Viva':             'bg-rose-100 text-rose-700',
    'Other':            'bg-slate-100 text-slate-500',
  };

  return (
    <div className="space-y-4">
      {terms.map(term => {
        const totalCredits = term.termCourses.reduce((s, tc) => s + tc.course.credits, 0);
        return (
          <details key={term.id} open className="border border-slate-200 rounded-xl overflow-hidden">
            <summary className="flex items-center justify-between px-5 py-3 bg-slate-50 cursor-pointer hover:bg-slate-100 transition">
              <span className="font-semibold text-slate-900 text-sm">{term.label}</span>
              <span className="text-xs text-slate-500">
                {term.termCourses.length} course{term.termCourses.length !== 1 ? 's' : ''} · {totalCredits} credits
              </span>
            </summary>
            {term.termCourses.length > 0 && (
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-slate-100 bg-white">
                    <th className="text-left px-5 py-2 font-semibold">Code</th>
                    <th className="text-left px-5 py-2 font-semibold">Course Title</th>
                    <th className="text-center px-4 py-2 font-semibold w-20">Credits</th>
                    <th className="text-center px-4 py-2 font-semibold w-32">Category</th>
                    <th className="text-center px-4 py-2 font-semibold w-20">Syllabus</th>
                  </tr>
                </thead>
                <tbody>
                  {term.termCourses.map((tc, i) => (
                    <tr key={tc.id}
                      className={`border-b border-slate-50 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}`}>
                      <td className="px-5 py-3 font-mono text-xs text-blue-700 font-semibold whitespace-nowrap">
                        {tc.course.code}
                      </td>
                      <td className="px-5 py-3 text-slate-800">{tc.course.title}</td>
                      <td className="px-4 py-3 text-center font-semibold text-slate-700">{tc.course.credits}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap ${CATEGORY_COLORS[tc.category] ?? 'bg-slate-100 text-slate-600'}`}>
                          {tc.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {tc.course.syllabusUrl ? (
                          <a href={tc.course.syllabusUrl} target="_blank" rel="noopener noreferrer"
                            className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                            PDF
                          </a>
                        ) : (
                          <span className="text-slate-300 text-xs">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </details>
        );
      })}
    </div>
  );
}

interface Props { degree: string }

export default async function AcademicProgramPage({ degree }: Props) {
  const program = await fetchProgram(degree);

  if (!program) {
    return (
      <main className="bg-white section-py">
        <div className="container-custom max-w-4xl">
          <div className="text-center py-24">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📄</span>
            </div>
            <h2 className="text-xl font-semibold text-slate-700 mb-2">
              {degree} program information not available yet
            </h2>
            <p className="text-slate-500 text-sm">
              Content will appear here once published by the administration.
            </p>
            <Link href="/contact"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition">
              Contact Department
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Fetch sections and terms in parallel
  const [sections, terms] = await Promise.all([
    fetchSections(program.id),
    fetchTerms(program.id),
  ]);

  const hasAnything = sections.length > 0 || terms.length > 0;

  return (
    <main className="bg-white section-py">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* ── Main content ── */}
          <div className="lg:col-span-3">

            {!hasAnything ? (
              <div className="text-center py-24">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📋</span>
                </div>
                <h2 className="text-xl font-semibold text-slate-700 mb-2">
                  No content published yet
                </h2>
                <p className="text-slate-500 text-sm">
                  {degree} program content will appear here once the administration publishes it.
                </p>
              </div>
            ) : (
              <div className="space-y-12">
                {/* Published sections */}
                {sections.map(s => <SectionBlock key={s.id} section={s} />)}

                {/* Curriculum table */}
                {terms.length > 0 && (
                  <section id="curriculum" className="scroll-mt-20">
                    <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-blue-100">
                      Curriculum
                    </h2>
                    <TermsTable terms={terms} />
                  </section>
                )}
              </div>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="space-y-5">
            {/* Quick facts — only show if we have real data */}
            {(program.duration || program.totalCredits > 0) && (
              <div className="bg-[#172554] text-white rounded-2xl p-5">
                <h3 className="font-bold mb-4 text-xs uppercase tracking-wider text-blue-200">
                  Program Details
                </h3>
                {[
                  program.duration         && ['Duration', program.duration],
                  program.totalCredits > 0 && ['Credits', String(program.totalCredits)],
                  program.totalSeats       && ['Seats', String(program.totalSeats)],
                  program.tuitionFee       && ['Tuition', program.tuitionFee],
                ].filter(Boolean).map((row) => {
                  const [label, val] = row as [string, string];
                  return (
                    <div key={label} className="flex justify-between py-2 border-b border-white/10 last:border-0 text-sm">
                      <span className="text-blue-200/70">{label}</span>
                      <span className="font-medium">{val}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Section navigation */}
            {sections.length > 0 && (
              <nav className="border border-slate-200 rounded-2xl p-5">
                <h3 className="font-bold text-slate-900 mb-3 text-xs uppercase tracking-wider">
                  On This Page
                </h3>
                <ul className="space-y-1">
                  {sections.map(s => (
                    <li key={s.id}>
                      <a href={`#${s.sectionKey}`}
                        className="text-sm text-slate-500 hover:text-blue-700 transition block py-0.5">
                        {s.title}
                      </a>
                    </li>
                  ))}
                  {terms.length > 0 && (
                    <li>
                      <a href="#curriculum"
                        className="text-sm text-slate-500 hover:text-blue-700 transition block py-0.5">
                        Curriculum
                      </a>
                    </li>
                  )}
                </ul>
              </nav>
            )}

            {/* Brochure */}
            {program.brochureUrl && (
              <a href={program.brochureUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full border-2 border-dashed border-blue-300 text-blue-700 hover:bg-blue-50 text-sm font-semibold py-3 rounded-xl transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z"/>
                </svg>
                Download Brochure
              </a>
            )}

            {/* Apply */}
            <Link href="/admissions"
              className="flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 rounded-xl transition">
              Apply Now
            </Link>

            <Link href="/contact"
              className="flex items-center justify-center w-full border border-slate-200 hover:border-blue-300 text-slate-600 hover:text-blue-700 text-sm font-semibold py-3 rounded-xl transition">
              Contact Department
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
