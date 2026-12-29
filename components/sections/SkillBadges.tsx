'use client';

import { getSkillsByCategory } from '@/lib/data/skills';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function SkillBadges() {
  const { t } = useLanguage();
  // Technology names stay the same in both languages, so only a few entries have a translation.
  const translate = (name: string) => t.about.skillNames[name] ?? name;

  return (
    <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
      {getSkillsByCategory().map((group) => (
        <div key={group.category} className="border-t border-line pt-4">
          <h3 className="text-h3">{translate(group.category)}</h3>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-muted">
            {group.skills.map((skill) => (
              <li key={skill.name}>{translate(skill.name)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
