'use client';

import Link from 'next/link';
import { buttonClass, textLinkClass } from '@/components/ui/Button';
import { personal } from '@/lib/data/personal';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function Hero() {
  const { t } = useLanguage();
  return (
    <section className="page-container pt-32 pb-16 md:pt-48 md:pb-24">
      <h1 className="text-display">
        {personal.firstName}
        <br />
        {personal.lastName}
      </h1>
      <p className="mt-6 text-h3">{t.hero.title}</p>
      <p className="mt-2 max-w-reading text-muted">{t.hero.tagline}</p>

      <Link href="/contact" className={buttonClass('primary', 'mt-8')}>
        {t.hero.hireMe}
      </Link>

      <div className="mt-4 flex gap-6">
        <a href={personal.github} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
          GitHub
        </a>
        <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
          LinkedIn
        </a>
      </div>
    </section>
  );
}
