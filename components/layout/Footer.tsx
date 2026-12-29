'use client';

import { textLinkClass } from '@/components/ui/Button';
import { personal } from '@/lib/data/personal';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-line">
      <div className="page-container flex flex-col justify-between gap-4 py-8 md:flex-row md:items-center">
        <div>
          <p className="font-medium">{personal.name}</p>
          <p className="text-ui text-muted">{t.hero.title}</p>
        </div>

        <div className="flex gap-6">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
            GitHub
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
            LinkedIn
          </a>
        </div>

        <p className="text-caption text-muted">
          © {new Date().getFullYear()} {personal.name}. {t.footer.builtWith}.
        </p>
      </div>
    </footer>
  );
}
