import { forwardRef } from 'react';
import { Field, fieldClass } from './Field';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => (
    <Field id={id} label={label} error={error}>
      <textarea
        ref={ref}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass(!!error, className)}
        {...props}
      />
    </Field>
  )
);

Textarea.displayName = 'Textarea';
