'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle } from 'lucide-react';
import { contactSchema, ContactSchema } from '@/lib/validations/contact';
import { buttonClass, textLinkClass } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { useLanguage } from '@/lib/i18n/LanguageContext';

type FormState = 'idle' | 'loading' | 'success' | 'error';

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const successRef = useRef<HTMLHeadingElement>(null);
  const { t } = useLanguage();

  // The form is replaced on success, so move focus to the message instead of losing it.
  useEffect(() => {
    if (formState === 'success') successRef.current?.focus();
  }, [formState]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactSchema) {
    setFormState('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? 'Something went wrong');
      }

      setFormState('success');
      reset();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to send message');
      setFormState('error');
    }
  }

  if (formState === 'success') {
    return (
      <div className="border-y border-line py-6">
        <h3 ref={successRef} tabIndex={-1} className="text-h3 text-success">
          {t.form.messageSent}
        </h3>
        <p className="mt-2 text-muted">{t.form.thankYou}</p>
        <button type="button" onClick={() => setFormState('idle')} className={`${textLinkClass} mt-2`}>
          {t.form.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          id="name"
          autoComplete="name"
          label={t.form.name}
          placeholder={t.form.namePlaceholder}
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          id="email"
          autoComplete="email"
          label={t.form.email}
          type="email"
          placeholder={t.form.emailPlaceholder}
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <Input
        id="subject"
        label={t.form.subject}
        placeholder={t.form.subjectPlaceholder}
        error={errors.subject?.message}
        {...register('subject')}
      />

      <Textarea
        id="message"
        label={t.form.message}
        placeholder={t.form.messagePlaceholder}
        rows={6}
        error={errors.message?.message}
        {...register('message')}
      />

      {formState === 'error' && (
        <p role="alert" className="flex items-start gap-2 text-ui text-danger">
          <AlertCircle size={20} className="shrink-0" aria-hidden />
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={formState === 'loading'}
        className={buttonClass('primary', 'sm:self-start')}
      >
        {formState === 'loading' ? t.form.sending : t.form.send}
      </button>
    </form>
  );
}
