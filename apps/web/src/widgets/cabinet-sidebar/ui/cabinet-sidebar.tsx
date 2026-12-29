import { ROLE_LABELS, type SessionUser } from '@rcoi/contracts';
import Link from 'next/link';
import { SignOutButton } from '@/features/sign-out';
import { ThemeToggle } from '@/features/switch-theme';
import { ROUTES } from '@/shared/config';
import { Logo } from '@/shared/ui';
import { getSidebarLinks } from '../lib/get-links';
import { SidebarLink } from './sidebar-link';

export function CabinetSidebar({ user }: { user: SessionUser }) {
  return (
    <aside className="bg-hero text-white">
      <div className="grid gap-3 px-4 py-6 lg:sticky lg:top-0 lg:max-h-dvh lg:gap-6 lg:overflow-y-auto">
        <div className="flex items-center justify-between">
          <Link href={ROUTES.home} className="flex items-center gap-3 px-3 text-lg font-bold">
            <Logo isInverted />
            РЦОИ
          </Link>
          <ThemeToggle className="hover:bg-brand-light" />
        </div>
        <div className="px-3">
          <p className="text-lg font-semibold">{ROLE_LABELS[user.role]}</p>
          <p className="text-on-brand">{user.name}</p>
        </div>
        <nav aria-label="Меню кабинета" className="flex flex-wrap gap-0.5 lg:grid">
          {getSidebarLinks(user.role).map(({ href, label }) => (
            <SidebarLink key={href} href={href}>
              {label}
            </SidebarLink>
          ))}
        </nav>
        <div className="flex gap-6 px-3 text-on-brand lg:grid lg:justify-items-start lg:gap-0">
          <Link href={ROUTES.password} className="py-2 underline underline-offset-4">
            Сменить пароль
          </Link>
          <SignOutButton className="py-2 underline underline-offset-4" />
        </div>
      </div>
    </aside>
  );
}
