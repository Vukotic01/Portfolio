import { forwardRef } from 'react';
import { Field, fieldClass } from './Field';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => (
    <Field id={id} label={label} error={error}>
      <input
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

Input.displayName = 'Input';
