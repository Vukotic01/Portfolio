'use client';

import { experience } from '@/lib/data/experience';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function ExperienceTimeline() {
  const { t } = useLanguage();
  return (
    <ol className="divide-y divide-line border-t border-line">
      {experience.map((job, i) => {
        const tr = t.experience[i] ?? job;
        return (
          <li key={`${job.company}-${i}`} className="py-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:gap-8">
              <div>
                <h3 className="text-h3">{tr.role}</h3>
                <p>{job.company}</p>
                <p className="text-ui text-muted">{tr.industry}</p>
              </div>
              <div className="shrink-0 text-ui text-muted sm:text-right">
                <p className="tabular-nums">{tr.period}</p>
                <p>{tr.location}</p>
              </div>
            </div>
            <ul className="mt-4 max-w-reading list-disc space-y-2 pl-4 text-muted">
              {tr.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
