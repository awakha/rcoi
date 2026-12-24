import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../lib';

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-310 px-gutter', className)} {...props} />;
}

const SECTION_TONES = {
  plain: '',
  tint: 'bg-tint',
  dark: 'bg-deep text-white',
} as const;

interface SectionProps extends ComponentProps<'section'> {
  tone?: keyof typeof SECTION_TONES;
}

/** Полоса страницы на всю ширину, содержимое держится в общей колонке */
export function Section({ tone = 'plain', className, children, ...props }: SectionProps) {
  return (
    <section className={cn('py-section', SECTION_TONES[tone], className)} {...props}>
      <Container className="grid gap-6">{children}</Container>
    </section>
  );
}

interface WorkspaceHeaderProps {
  title: string;
  text?: string;
  actions?: ReactNode;
}

/** Заголовок страницы в кабинете */
export function WorkspaceHeader({ title, text, actions }: WorkspaceHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex-[1_1_24rem]">
        <h1 className="text-3xl">{title}</h1>
        {text && <p className="mt-2 max-w-[44em] text-muted">{text}</p>}
      </div>
      {actions}
    </header>
  );
}

interface PanelProps {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function Panel({ title, actions, children }: PanelProps) {
  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2 className="text-xl">{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

/** Обычная страница сайта: заголовок и содержимое в одной колонке */
export function Page({ className, ...props }: ComponentProps<'div'>) {
  return <Container className={cn('grid gap-6 pt-8 pb-section', className)} {...props} />;
}

export function Lead(props: ComponentProps<'p'>) {
  return <p className="max-w-[38em] text-lg text-muted" {...props} />;
}

/** Мелкое пояснение под таблицей: источники и оговорки */
export function Note(props: ComponentProps<'p'>) {
  return <p className="max-w-[60em] text-sm text-muted [&_a]:text-link" {...props} />;
}

interface CalloutProps {
  title: string;
  children: ReactNode;
  action: ReactNode;
}

/** Тёмная полоса с одним действием */
export function Callout({ title, children, action, ...props }: CalloutProps & { id?: string }) {
  return (
    <section className="bg-deep py-section text-white" {...props}>
      <Container className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
        <div className="grid max-w-2xl flex-[1_1_20rem] gap-3 text-lg">
          <h2>{title}</h2>
          <p>{children}</p>
        </div>
        {action}
      </Container>
    </section>
  );
}
