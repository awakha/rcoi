import Link from 'next/link';
import type { ComponentProps } from 'react';
import { cn } from '../lib';
import { Spinner } from './spinner';

const VARIANTS = {
  primary:
    'border-brand bg-brand text-white shadow-sm enabled:hover:border-brand-light enabled:hover:bg-brand-light enabled:hover:shadow-md',
  outline: 'border-ink bg-surface text-ink shadow-sm hover:bg-map hover:shadow-md',
  quiet: 'border-line bg-surface text-ink hover:border-ink hover:bg-map',
  soft: 'border-tint bg-tint text-ink hover:border-ink hover:bg-map',
  danger: 'border-alert bg-surface text-alert hover:bg-alert-tint',
  white: 'border-white bg-white text-navy shadow-sm hover:border-ice hover:bg-ice hover:shadow-md',
  ghost: 'border-sky bg-transparent text-white hover:border-brand-light hover:bg-brand-light',
} as const;

const SIZES = {
  md: 'min-h-12 px-6',
  sm: 'min-h-11 px-4',
} as const;

interface ButtonStyle {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
}

function getButtonClasses({ variant = 'primary', size = 'md' }: ButtonStyle, className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-md border-[1.5px] py-2 text-center leading-snug font-semibold',
    'transition duration-180 hover:-translate-y-px active:translate-y-0 active:shadow-sm',
    'disabled:translate-y-0 disabled:cursor-not-allowed disabled:border-disabled disabled:bg-disabled disabled:text-ink disabled:shadow-none',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

interface ButtonProps extends ComponentProps<'button'>, ButtonStyle {
  isLoading?: boolean;
}

export function Button({
  variant,
  size,
  isLoading = false,
  className,
  disabled,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={getButtonClasses({ variant, size }, className)}
      {...props}
    >
      {isLoading && <Spinner />}
      {children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonStyle;

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  // У ссылки нет состояния enabled, поэтому подсветку основной кнопки задаём отдельно
  const hover = (variant ?? 'primary') === 'primary' && 'hover:bg-brand-light hover:shadow-md';
  return <Link className={cn(getButtonClasses({ variant, size }, className), hover)} {...props} />;
}

type ButtonAnchorProps = ComponentProps<'a'> & ButtonStyle;

/** Ссылка на другой сайт */
export function ButtonAnchor({ variant, size, className, ...props }: ButtonAnchorProps) {
  return (
    <a
      target="_blank"
      rel="noreferrer"
      className={getButtonClasses({ variant, size }, className)}
      {...props}
    />
  );
}

export function IconButton({ className, type = 'button', ...props }: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={cn(
        'grid size-11 shrink-0 place-items-center rounded-md transition-colors duration-180 hover:bg-tint',
        className,
      )}
      {...props}
    />
  );
}
