'use client';

import { PageWrapper } from '@/components/layout/PageWrapper';
import { ProjectGrid } from '@/components/sections/ProjectGrid';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function ProjectsContent() {
  const { t } = useLanguage();

  return (
    <PageWrapper className="page-container pt-32 pb-24">
      <h1 className="text-display">{t.projects.title}</h1>
      <p className="mt-4 mb-12 max-w-reading text-muted">{t.projects.subtitle}</p>
      <ProjectGrid />
    </PageWrapper>
  );
}
