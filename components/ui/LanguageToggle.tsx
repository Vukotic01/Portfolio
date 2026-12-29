'use client';

import { useLanguage } from '@/lib/i18n/LanguageContext';
import { iconButtonClass } from './Button';

export function LanguageToggle() {
  const { lang, toggle } = useLanguage();
  const label = lang === 'en' ? 'SR: Prikaži na srpskom' : 'EN: Show in English';

  return (
    <button type="button" onClick={toggle} className={iconButtonClass} aria-label={label} title={label}>
      {lang === 'en' ? 'SR' : 'EN'}
    </button>
  );
}
