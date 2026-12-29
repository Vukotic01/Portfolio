'use client';

import { PageWrapper } from '@/components/layout/PageWrapper';
import { ContactForm } from '@/components/sections/ContactForm';
import { textLinkClass } from '@/components/ui/Button';
import { personal } from '@/lib/data/personal';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function ContactContent() {
  const { t } = useLanguage();

  const contactInfo = [
    { label: 'GitHub', value: 'github.com/Vukotic01', href: personal.github },
    { label: 'LinkedIn', value: 'linkedin.com/in/veljko-vukotic', href: personal.linkedin },
    { label: t.contact.location, value: personal.location, href: null },
  ];

  return (
    <PageWrapper className="page-container pt-32 pb-24">
      <h1 className="text-display">{t.contact.title}</h1>
      <p className="mt-4 mb-12 max-w-reading text-muted">{t.contact.subtitle}</p>

      <div className="grid gap-x-24 gap-y-16 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <h2 className="mb-6 text-h2">{t.contact.sendMessage}</h2>
          <ContactForm />
        </section>

        <section className="lg:col-span-2">
          <h2 className="mb-6 text-h2">{t.contact.findOnline}</h2>
          <dl className="divide-y divide-line border-y border-line">
            {contactInfo.map(({ label, value, href }) => (
              <div key={label} className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 text-ui">
                <dt className="text-muted">{label}</dt>
                <dd>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 text-h3">{t.contact.availableStatus}</h3>
          <p className="mt-2 text-muted">{t.contact.availableText}</p>
        </section>
      </div>
    </PageWrapper>
  );
}
