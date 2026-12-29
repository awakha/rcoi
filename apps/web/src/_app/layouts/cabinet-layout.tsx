import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { SessionProvider } from '@/entities/session';
import { ROUTES } from '@/shared/config';
import { getSession } from '@/shared/server-api';
import { SkipLink } from '@/shared/ui';
import { CabinetSidebar } from '@/widgets/cabinet-sidebar';
import { DemoBar } from '@/widgets/demo-bar';

/** Боковое меню общее для всех кабинетов и остаётся на месте при переходах */
export async function CabinetLayout({ children }: { children: ReactNode }) {
  const user = await getSession();
  if (!user) redirect(ROUTES.login);

  return (
    <SessionProvider user={user}>
      <SkipLink />
      <DemoBar />
      <div className="grid min-h-dvh content-start lg:grid-cols-[16rem_minmax(0,1fr)] lg:content-stretch">
        <CabinetSidebar user={user} />
        <main
          id="content"
          className="grid content-start gap-8 px-gutter pt-[clamp(1.5rem,3vw,3rem)] pb-16"
        >
          {children}
        </main>
      </div>
    </SessionProvider>
  );
}
