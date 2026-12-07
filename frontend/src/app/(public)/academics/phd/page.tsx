import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';
import AcademicProgramPage from '@/components/academics/AcademicProgramPage';

export const metadata: Metadata = { title: 'PhD in CSE — GSTU CSE' };
export const dynamic = 'force-dynamic';

export default async function PhDPage() {
  return (
    <>
      <SectionHero
        tag="Doctoral"
        title="Doctor of Philosophy in CSE"
        description="Research-Based Doctoral Program"
        icon="📚"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Academics', href: '/academics' },
          { label: 'PhD' },
        ]}
      />
      <AcademicProgramPage degree="PhD" />
    </>
  );
}
