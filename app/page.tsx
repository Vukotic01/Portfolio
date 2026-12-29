'use client';

import Link from 'next/link';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Hero } from '@/components/sections/Hero';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { buttonClass, textLinkClass } from '@/components/ui/Button';
import { getFeaturedProjects } from '@/lib/data/projects';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function HomePage() {
  const featured = getFeaturedProjects();
  const { t } = useLanguage();

  return (
    <PageWrapper>
      <Hero />

      <section className="page-container">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-h2">{t.home.featuredProjects}</h2>
          <Link href="/projects" className={`${textLinkClass} shrink-0`}>
            {t.home.viewAll}
          </Link>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ul>
      </section>

      <section className="page-container py-16 md:py-24">
        <h2 className="max-w-reading text-h2">{t.home.ctaTitle}</h2>
        <p className="mt-4 max-w-reading text-muted">{t.home.ctaDesc}</p>
        <p className="mt-4 text-ui text-muted">{t.home.ctaAvailability}</p>
        <Link href="/contact" className={buttonClass('outline', 'mt-8')}>
          {t.home.getInTouch}
        </Link>
      </section>
    </PageWrapper>
  );
}
