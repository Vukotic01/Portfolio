'use client';

import Link from 'next/link';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { ProjectGallery } from '@/components/sections/ProjectGallery';
import { buttonClass, textLinkClass } from '@/components/ui/Button';
import { Project } from '@/types';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function ProjectDetailContent({ project }: { project: Project }) {
  const { t } = useLanguage();
  const text = t.projectData[project.slug] ?? project;
  const gallery = project.gallery ?? [];

  const sections = [
    { label: t.projectDetail.problem, content: text.problem },
    { label: t.projectDetail.solution, content: text.solution },
    { label: t.projectDetail.outcome, content: text.outcome },
  ];

  return (
    <PageWrapper className="page-container pt-24 pb-24">
      <Link href="/projects" className={textLinkClass}>
        {t.projectDetail.backToProjects}
      </Link>

      <h1 className="mt-6 max-w-4xl text-display">{project.title}</h1>
      <p className="mt-4 max-w-reading text-h3 font-normal text-muted">{text.shortDescription}</p>
      <p className="mt-4 text-ui">{project.tags.map((tag) => t.about.skillNames[tag] ?? tag).join(', ')}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('outline')}>
          {t.projectDetail.viewOnGithub}
        </a>
        {project.frontendUrl && (
          <a href={project.frontendUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('outline')}>
            {t.projectDetail.frontendProject}
          </a>
        )}
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('primary')}>
            {t.projectDetail.liveDemo}
          </a>
        )}
      </div>

      <section className="mt-16 border-t border-line pt-6">
        <h2 className="text-h3">{t.projectDetail.techStack}</h2>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-muted">
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-reading">
        <h2 className="text-h2">{t.projectDetail.overview}</h2>
        <p className="mt-4 text-muted">{text.description}</p>
      </section>

      {gallery.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-h2">{t.projectDetail.gallery}</h2>
          <ProjectGallery images={gallery} />
        </section>
      )}

      <div className="mt-16 max-w-reading space-y-12">
        {sections.map(({ label, content }) => (
          <section key={label}>
            <h2 className="text-h2">{label}</h2>
            <p className="mt-4 text-muted">{content}</p>
          </section>
        ))}
      </div>
    </PageWrapper>
  );
}
