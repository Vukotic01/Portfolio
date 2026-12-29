import { cn } from '@/lib/utils/cn';

const base =
  'inline-flex min-h-10 items-center justify-center rounded-md border px-4 py-2 text-ui font-medium transition-colors active:translate-y-px max-md:min-h-11 pointer-coarse:min-h-11 disabled:cursor-not-allowed disabled:translate-y-0 disabled:border-line disabled:bg-surface disabled:text-muted';

const variants = {
  primary:
    'border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover',
  outline:
    'border-control-line text-text hover:border-text hover:bg-surface active:bg-line',
};

/** Shared by <button>, <a> and <Link>, so actions look the same whatever the element. */
export function buttonClass(variant: keyof typeof variants, className?: string) {
  return cn(base, variants[variant], className);
}

/** Plain text action. The minimum height keeps a comfortable target. */
export const textLinkClass =
  'inline-flex min-h-10 items-center text-ui font-medium text-accent underline decoration-1 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-2 active:text-text max-md:min-h-11 pointer-coarse:min-h-11 disabled:cursor-not-allowed disabled:text-muted disabled:no-underline';

/** Icon-only controls. Always pair with aria-label and title. */
export const iconButtonClass =
  'inline-flex size-10 shrink-0 items-center justify-center rounded-sm text-ui font-medium text-muted transition-colors hover:bg-surface hover:text-text active:bg-line max-md:size-11 pointer-coarse:size-11 disabled:cursor-not-allowed disabled:opacity-50';

/** Selectable text: navigation and filters. The underline marks the selected item without relying on color. */
export function selectableClass(selected: boolean) {
  return cn(
    'inline-flex min-h-10 items-center text-ui font-medium underline decoration-2 underline-offset-8 transition-colors active:text-accent max-md:min-h-11 pointer-coarse:min-h-11 disabled:cursor-not-allowed disabled:opacity-50',
    selected
      ? 'text-text decoration-accent'
      : 'text-muted decoration-transparent hover:text-text hover:decoration-control-line'
  );
}
