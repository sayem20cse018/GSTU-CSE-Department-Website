import type { Metadata } from 'next';
import Link from 'next/link';
import { AdminPageTitle } from '@/context/AdminPageContext';

export const metadata: Metadata = { title: 'Academics — GSTU CSE Admin' };

const SECTIONS = [
  { label: 'Programs',         href: '/admin/academics/programs',           icon: '🎓', desc: 'Manage BSc, MSc, MPhil and PhD programs',        color: 'from-blue-600/20 to-indigo-600/10 border-blue-600/20' },
  { label: 'Section Content',  href: '/admin/academics/programs/sections',  icon: '📝', desc: 'Edit the 10 academic content sections per program', color: 'from-indigo-600/20 to-blue-600/10 border-indigo-600/20' },
  { label: 'Courses',          href: '/admin/academics/courses',            icon: '📚', desc: 'Add and edit course catalog',                       color: 'from-violet-600/20 to-purple-600/10 border-violet-600/20' },
  { label: 'Resources',        href: '/admin/academics/resources',          icon: '📋', desc: 'Upload routines, schedules, results',               color: 'from-amber-600/20 to-orange-600/10 border-amber-600/20' },
  { label: 'Labs',             href: '/admin/academics/labs',               icon: '🔬', desc: 'Manage laboratory information',                     color: 'from-emerald-600/20 to-teal-600/10 border-emerald-600/20' },
  { label: 'Calendar',         href: '/admin/academics/calendar',           icon: '📅', desc: 'Upload academic session calendars',                 color: 'from-teal-600/20 to-green-600/10 border-teal-600/20' },
  { label: 'Syllabus',         href: '/admin/academics/syllabus',           icon: '📄', desc: 'Upload and manage syllabus documents',              color: 'from-rose-600/20 to-pink-600/10 border-rose-600/20' },
];

export default function AcademicsAdminPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <AdminPageTitle title="Academics Management" />
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">Academics</h2>
        <p className="text-slate-500 text-sm mt-1">
          Manage all academic content for the public website. Use <strong>Section Content</strong> to
          edit the 10 academic sections (Overview, Mission, PEO, PLO, etc.) for each program.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SECTIONS.map(s => (
          <Link key={s.label} href={s.href}
            className={`group bg-gradient-to-br border rounded-2xl p-6 hover:scale-[1.02] transition-transform ${s.color}`}>
            <span className="text-3xl block mb-3" aria-hidden="true">{s.icon}</span>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition">{s.label}</h3>
            <p className="text-slate-500 text-sm mt-1">{s.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
