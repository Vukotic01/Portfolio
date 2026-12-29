'use client';

import { PageWrapper } from '@/components/layout/PageWrapper';
import { SkillBadges } from '@/components/sections/SkillBadges';
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline';
import { buttonClass } from '@/components/ui/Button';
import { personal } from '@/lib/data/personal';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function AboutContent() {
  const { t } = useLanguage();

  return (
    <PageWrapper className="page-container pt-32 pb-24">
      <section>
        <h1 className="text-display">
          {t.about.title}
          <br />
          {t.about.titleAccent}
        </h1>

        <div className="mt-12 max-w-reading">
          <h2 className="text-h2">
            {t.about.hi} {personal.firstName}{t.about.hiSuffix}
          </h2>
          <div className="mt-4 space-y-4 text-muted">
            {t.about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass('outline', 'mt-8')}
          >
            {t.about.viewGithub}
          </a>
        </div>
      </section>

      <section className="mt-16 md:mt-24">
        <h2 className="text-h2">{t.about.education}</h2>
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-line pt-6 sm:flex-row sm:gap-8">
          <div>
            <h3 className="text-h3">{t.about.degree}</h3>
            <p>{personal.education.institution}</p>
          </div>
          <div className="shrink-0 text-ui text-muted sm:text-right">
            <p>{t.about.graduated}</p>
            <p>{personal.education.location}</p>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-h2">{t.about.skillsTitle}</h2>
        <SkillBadges />
      </section>

      <section className="mt-16 md:mt-24">
        <h2 className="mb-6 text-h2">{t.about.bgTitle}</h2>
        <ExperienceTimeline />
      </section>
    </PageWrapper>
  );
}
