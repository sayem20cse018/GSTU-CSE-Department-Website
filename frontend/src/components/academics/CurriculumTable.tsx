'use client';

import { useEffect, useState } from 'react';

interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  type: string;
  syllabusUrl?: string;
}

interface TermCourse {
  id: string;
  category: string;
  sortOrder: number;
  course: Course;
}

interface Term {
  id: string;
  label: string;
  termKey: string;
  sortOrder: number;
  termCourses: TermCourse[];
}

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
  // Legacy support for old type values
  'core':             'bg-blue-100 text-blue-700',
  'elective':         'bg-violet-100 text-violet-700',
  'lab':              'bg-emerald-100 text-emerald-700',
  'sessional':        'bg-amber-100 text-amber-700',
};

interface Props {
  degree: string;
  programId?: string;
}

export default function CurriculumTable({ degree, programId }: Props) {
  const [terms, setTerms] = useState<Term[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!programId) {
      // No programId — try to find program first
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
      fetch(`${apiUrl}/academics/programs/${degree}`)
        .then(r => r.ok ? r.json() : null)
        .then((d: { data?: { id: string } } | { id: string } | null) => {
          if (!d) { setLoading(false); return; }
          const id = ('data' in d && d.data) ? d.data.id : (d as { id: string }).id;
          if (!id) { setLoading(false); return; }
          return fetch(`${apiUrl}/academics/programs/${id}/terms`)
            .then(r => r.ok ? r.json() : null)
            .then((td: { data?: Term[] } | Term[] | null) => {
              if (!td) return;
              const list = Array.isArray(td) ? td : ((td as { data?: Term[] }).data ?? []);
              setTerms(list);
            });
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
      fetch(`${apiUrl}/academics/programs/${programId}/terms`)
        .then(r => r.ok ? r.json() : null)
        .then((d: { data?: Term[] } | Term[] | null) => {
          if (!d) return;
          const list = Array.isArray(d) ? d : ((d as { data?: Term[] }).data ?? []);
          setTerms(list);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [degree, programId]);

  if (loading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-12 bg-slate-100 rounded-xl animate-pulse"/>
        ))}
      </div>
    );
  }

  if (!terms.length) {
    return (
      <div className="text-center py-10 border border-slate-200 rounded-xl">
        <p className="text-sm text-slate-400">
          No curriculum published yet for this program.
        </p>
      </div>
    );
  }

  const totalCourses = terms.reduce((s, t) => s + t.termCourses.length, 0);
  const totalCredits = terms.reduce((s, t) =>
    s + t.termCourses.reduce((cs, tc) => cs + tc.course.credits, 0), 0);

  return (
    <div className="space-y-2">
      {/* Summary */}
      <div className="flex flex-wrap gap-4 text-sm mb-4">
        <span className="text-slate-600"><strong className="text-slate-900">{terms.length}</strong> Terms</span>
        <span className="text-slate-600"><strong className="text-slate-900">{totalCourses}</strong> Courses</span>
        <span className="text-slate-600"><strong className="text-slate-900">{totalCredits}</strong> Credits</span>
      </div>

      {terms.map(term => {
        const termCredits = term.termCourses.reduce((s, tc) => s + tc.course.credits, 0);
        return (
          <details key={term.id} className="border border-slate-200 rounded-xl overflow-hidden" open>
            <summary className="flex items-center justify-between px-4 py-3 bg-slate-50 cursor-pointer hover:bg-slate-100 transition list-none">
              <span className="font-semibold text-slate-900 text-sm">{term.label}</span>
              <span className="text-xs text-slate-500">
                {term.termCourses.length} courses · {termCredits} credits
              </span>
            </summary>

            {term.termCourses.length > 0 && (
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-slate-100">
                    <th className="text-left px-4 py-2 font-semibold">Code</th>
                    <th className="text-left px-4 py-2 font-semibold">Course Title</th>
                    <th className="text-center px-4 py-2 font-semibold w-16">Credits</th>
                    <th className="text-center px-4 py-2 font-semibold w-28">Category</th>
                  </tr>
                </thead>
                <tbody>
                  {term.termCourses.map((tc, i) => (
                    <tr key={tc.id}
                      className={`border-b border-slate-50 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                      <td className="px-4 py-3 font-mono text-xs text-blue-700 font-semibold whitespace-nowrap">
                        {tc.course.code}
                      </td>
                      <td className="px-4 py-3 text-slate-800">{tc.course.title}</td>
                      <td className="px-4 py-3 text-center font-semibold text-slate-700">
                        {tc.course.credits}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap
                          ${CATEGORY_COLORS[tc.category] ?? 'bg-slate-100 text-slate-600'}`}>
                          {tc.category}
                        </span>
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
