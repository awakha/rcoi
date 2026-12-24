'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function SidebarLink({ href, children }: { href: Route; children: ReactNode }) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      aria-current={pathname === href ? 'page' : undefined}
      className="flex min-h-11 items-center rounded-md px-3 transition-colors duration-180 hover:bg-brand-light aria-[current=page]:bg-brand-light aria-[current=page]:font-semibold"
    >
      {children}
    </Link>
  );
}
