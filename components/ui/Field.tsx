import { cn } from '@/lib/utils/cn';

export function fieldClass(hasError: boolean, className?: string) {
  return cn(
    'min-h-11 w-full rounded-md border bg-bg px-3 py-2 text-body text-text transition-colors placeholder:text-muted disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-muted',
    hasError ? 'border-danger' : 'border-control-line hover:border-text focus:border-accent',
    className
  );
}

interface FieldProps {
  id?: string;
  label?: string;
  error?: string;
  children: React.ReactNode;
}

export function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={id} className="text-ui font-medium">
          {label}
        </label>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-caption text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
