import { type ComponentProps, type ReactNode, useId } from 'react';
import { cn } from '../lib';
import { ChevronIcon } from './icons';

const CONTROL =
  'w-full min-h-12 rounded-md border-[1.5px] border-field bg-surface px-3 py-2 transition duration-180 enabled:hover:border-accent aria-invalid:border-alert disabled:bg-tint placeholder:text-muted';

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
}

interface FieldFrameProps extends FieldProps {
  id: string;
  children: ReactNode;
}

const getMessageId = (id: string) => `${id}-message`;

/** Связывает поле с подсказкой и ошибкой, чтобы экранный диктор их прочитал */
const getDescription = (id: string, { hint, error }: Pick<FieldProps, 'hint' | 'error'>) => ({
  id,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': (error ?? hint) ? getMessageId(id) : undefined,
});

function FieldFrame({ id, label, hint, error, className, children }: FieldFrameProps) {
  const message = error ?? hint;

  return (
    <div className={cn('grid content-start gap-1', className)}>
      <label htmlFor={id}>{label}</label>
      {children}
      {message && (
        <p id={getMessageId(id)} className={cn('text-sm', error ? 'text-alert' : 'text-muted')}>
          {message}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  className,
  ...props
}: FieldProps & ComponentProps<'input'>) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error} className={className}>
      <input className={CONTROL} {...props} {...getDescription(id, { hint, error })} />
    </FieldFrame>
  );
}

export function TextArea({
  label,
  hint,
  error,
  className,
  ...props
}: FieldProps & ComponentProps<'textarea'>) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error} className={className}>
      <textarea rows={6} className={CONTROL} {...props} {...getDescription(id, { hint, error })} />
    </FieldFrame>
  );
}

export function SelectField({
  label,
  hint,
  error,
  className,
  children,
  ...props
}: FieldProps & ComponentProps<'select'>) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          className={cn(CONTROL, 'appearance-none pr-10')}
          {...props}
          {...getDescription(id, { hint, error })}
        >
          {children}
        </select>
        <ChevronIcon className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-accent" />
      </div>
    </FieldFrame>
  );
}
