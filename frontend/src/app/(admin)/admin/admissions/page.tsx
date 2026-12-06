'use client';
import Link from 'next/link';
import { AdminPageTitle } from '@/context/AdminPageContext';

const SECTIONS = [
  {
    icon: '🎓',
    label: 'Undergraduate Content',
    desc: 'Manage UG admission sections: overview, eligibility, procedure, documents',
    href: '/admin/admissions/ug-content',
    color: 'bg-blue-50 border-blue-200 text-blue-800',
  },
  {
    icon: '🎓',
    label: 'Graduate Programs',
    desc: 'Manage MSc, MEngg, MPhil, PhD program admission info',
    href: '/admin/admissions/grad-programs',
    color: 'bg-violet-50 border-violet-200 text-violet-800',
  },
  {
    icon: '📢',
    label: 'Admission Notices',
    desc: 'Post and manage admission-specific notices, circulars, merit lists',
    href: '/admin/admissions/notices',
    color: 'bg-amber-50 border-amber-200 text-amber-800',
  },
  {
    icon: '📋',
    label: 'Requirements',
    desc: 'Manage admission requirements for UG and graduate programs',
    href: '/admin/admissions/requirements',
    color: 'bg-rose-50 border-rose-200 text-rose-800',
  },
  {
    icon: '💰',
    label: 'Tuition & Fees',
    desc: 'Manage fee structures, payment info, scholarships',
    href: '/admin/admissions/fees',
    color: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  },
  {
    icon: '📄',
    label: 'Applications',
    desc: 'Review and manage student admission applications',
    href: '/admin/admissions/applications',
    color: 'bg-slate-50 border-slate-200 text-slate-800',
  },
];

export default function AdmissionsAdminPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <AdminPageTitle title="Admissions" />
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900">Admissions Management</h1>
        <p className="text-sm text-slate-500 mt-0.5">Manage all admission-related content from one place</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SECTIONS.map(s => (
          <Link
            key={s.label}
            href={s.href}
            className={`flex flex-col gap-3 p-5 rounded-2xl border-2 ${s.color} hover:shadow-md transition-all group`}
          >
            <span className="text-3xl">{s.icon}</span>
            <div>
              <p className="font-bold text-sm">{s.label}</p>
              <p className="text-xs opacity-70 mt-0.5">{s.desc}</p>
            </div>
            <span className="text-xs font-semibold opacity-0 group-hover:opacity-100 transition">Manage →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
