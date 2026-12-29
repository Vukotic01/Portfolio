'use client';

import Link from 'next/link';
import { textLinkClass } from '@/components/ui/Button';
import { Project } from '@/types';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface ProjectCardProps {
  project: Project;
  /** Adds tags, tech and repository links. The home page shows only the short description. */
  detailed?: boolean;
  activeFilter?: string;
}

export function ProjectCard({ project, detailed = false, activeFilter }: ProjectCardProps) {
  const { t } = useLanguage();
  // Rows sit under the page title on Projects, and under a section heading on the home page.
  const Heading = detailed ? 'h2' : 'h3';

  const githubHref =
    activeFilter === 'Frontend' && project.frontendUrl
      ? project.frontendUrl
      : activeFilter === 'Backend' && project.backendUrl
      ? project.backendUrl
      : project.githubUrl;

  return (
    <li className="group relative grid gap-x-8 gap-y-2 py-6 md:grid-cols-12 md:py-8">
      <Heading className="text-h3 decoration-accent decoration-2 underline-offset-4 group-hover:underline md:col-span-4">
        {project.title}
      </Heading>

      <div className="md:col-span-5">
        <p className="max-w-reading text-muted">
          {t.projectData[project.slug]?.shortDescription ?? project.shortDescription}
        </p>
        {detailed && (
          <div className="mt-4 text-ui">
            <p>{project.tags.map((tag) => t.about.skillNames[tag] ?? tag).join(', ')}</p>
            <p className="text-muted">{project.tech.join(', ')}</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-x-6 md:col-span-3 md:-mt-2 md:content-start md:justify-end">
        {/* The ::after covers the row, so the whole item opens the project. */}
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`${t.projects.viewCaseStudy}: ${project.title}`}
          className={`${textLinkClass} after:absolute after:inset-0`}
        >
          {t.projects.viewCaseStudy}
        </Link>
        {detailed && (
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub: ${project.title}`}
            className={`${textLinkClass} relative z-10`}
          >
            GitHub
          </a>
        )}
        {detailed && project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.projectDetail.liveDemo}: ${project.title}`}
            className={`${textLinkClass} relative z-10`}
          >
            {t.projectDetail.liveDemo}
          </a>
        )}
      </div>
    </li>
  );
}
