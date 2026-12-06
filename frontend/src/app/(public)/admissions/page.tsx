import type { Metadata } from 'next';
import Link from 'next/link';
import SectionHero from '@/components/academics/SectionHero';

export const metadata: Metadata = { title: 'Admissions — GSTU CSE' };

const SECTIONS = [
  {
    icon: '🎓',
    title: 'Undergraduate Admission',
    desc: 'BSc (Hons) in Computer Science and Engineering — eligibility, procedure, and documents.',
    href: '/admissions/undergraduate',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: '🎓',
    title: 'Graduate Admission',
    desc: 'MSc, MEngg, MPhil, and PhD programs — qualifications, test, and procedure.',
    href: '/admissions/graduate',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: '📢',
    title: 'Admission Notice',
    desc: 'Official circulars, merit lists, result notices, and important announcements.',
    href: '/admissions/notice',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: '📋',
    title: 'Admission Requirements',
    desc: 'Academic qualifications and document checklist for all programs.',
    href: '/admissions/requirements',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: '💰',
    title: 'Tuition & Fees',
    desc: 'Current fee structures, payment methods, scholarships, and fee policy.',
    href: '/admissions/fees',
    color: 'from-emerald-500 to-teal-600',
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <SectionHero
        tag="Join Us"
        title="Admissions"
        description="Start your journey at GSTU CSE. We offer undergraduate and graduate programs in Computer Science and Engineering."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Admissions' }]}
      />

      <div className="bg-white section-py">
        <div className="container-custom max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTIONS.map(s => (
              <Link
                key={s.href}
                href={s.href}
                className="group flex flex-col border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all"
              >
                <div className={`h-2 bg-gradient-to-r ${s.color}`} />
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <h2 className="text-base font-bold text-slate-900 mb-2 group-hover:text-green-700 transition">
                    {s.title}
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed flex-1">{s.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-green-700 opacity-0 group-hover:opacity-100 transition">
                    <span>Learn more</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
