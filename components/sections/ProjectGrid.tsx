'use client';

import { useState } from 'react';
import { projects } from '@/lib/data/projects';
import { selectableClass } from '@/components/ui/Button';
import { ProjectCard } from './ProjectCard';
import { ProjectTag } from '@/types';
import { useLanguage } from '@/lib/i18n/LanguageContext';

type FilterOption = 'All' | ProjectTag;
const filters: FilterOption[] = ['All', 'Data engineering', 'Fullstack', 'Frontend', 'Backend'];

export function ProjectGrid() {
  const [active, setActive] = useState<FilterOption>('All');
  const { t } = useLanguage();

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <div>
      <div role="group" aria-label={t.projects.filterLabel} className="mb-4 flex flex-wrap gap-x-6">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={selectableClass(active === filter)}
          >
            {filter === 'All' ? t.projects.filterAll : t.about.skillNames[filter] ?? filter}
          </button>
        ))}
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} detailed activeFilter={active} />
        ))}
      </ul>
    </div>
  );
}
