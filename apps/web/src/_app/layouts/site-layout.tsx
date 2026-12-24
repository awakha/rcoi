import type { ReactNode } from 'react';
import { SkipLink } from '@/shared/ui';
import { DemoBar } from '@/widgets/demo-bar';
import { SiteFooter } from '@/widgets/site-footer';
import { SiteHeader } from '@/widgets/site-header';

/** Шапка и подвал общие: при переходах меняется только содержимое main */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <DemoBar />
      <SiteHeader />
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
