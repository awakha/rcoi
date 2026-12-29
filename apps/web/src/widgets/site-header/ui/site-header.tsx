import Link from 'next/link';
import { SizeToggle } from '@/features/switch-size';
import { ThemeToggle } from '@/features/switch-theme';
import { ROUTES } from '@/shared/config';
import { ButtonLink, Container, Logo } from '@/shared/ui';
import { MobileMenu } from './mobile-menu';
import { NavLinks } from './nav-links';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg shadow-sm">
      <Container className="flex items-center gap-2 py-3 max-xs:gap-1 nav:gap-8">
        <Link
          href={ROUTES.home}
          aria-label="РЦОИ, Чеченская Республика, на главную"
          className="flex shrink-0 items-center gap-3 leading-tight"
        >
          <Logo />
          <span>
            <span className="block text-lg font-bold max-[23rem]:hidden">РЦОИ</span>
            <span className="text-sm text-muted max-sm:hidden">Чеченская Республика</span>
          </span>
        </Link>
        <nav
          aria-label="Главное меню"
          className="flex flex-1 gap-x-6 max-nav:hidden in-data-[size=large]:hidden"
        >
          <NavLinks className="border-y-3 border-transparent hover:border-b-line aria-[current=page]:border-b-accent" />
        </nav>
        <div className="ml-auto flex items-center gap-2 max-xs:gap-1 max-xs:in-data-[size=large]:gap-0">
          <ThemeToggle />
          <SizeToggle />
          <ButtonLink
            href={ROUTES.login}
            size="sm"
            className="max-xs:px-3 max-xs:in-data-[size=large]:px-1.5"
          >
            Войти
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
