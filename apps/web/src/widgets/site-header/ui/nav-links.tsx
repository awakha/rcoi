'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/shared/lib';
import { LINKS } from '../config/links';

interface NavLinksProps {
  className?: string;
  onNavigate?: () => void;
}

export function NavLinks({ className, onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return LINKS.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={onNavigate}
      aria-current={pathname.startsWith(href) ? 'page' : undefined}
      className={cn(
        'flex min-h-11 items-center transition-colors duration-180 aria-[current=page]:font-semibold',
        className,
      )}
    >
      {label}
    </Link>
  ));
}
