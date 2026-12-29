import Link from 'next/link';
import { HOTLINE, ROUTES } from '@/shared/config';
import { Container, Logo } from '@/shared/ui';

const SECTIONS = [
  { href: ROUTES.exams, label: 'Расписание и правила' },
  { href: ROUTES.scores, label: 'Баллы ЕГЭ и ОГЭ' },
  { href: ROUTES.map, label: 'Карта ППЭ' },
  { href: ROUTES.documents, label: 'Документы и бланки' },
] as const;

export function SiteFooter() {
  return (
    <footer id="contacts" className="bg-hero text-white">
      <Container className="grid grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-8 py-12">
        <div>
          <Logo isInverted />
          <p className="mt-3 max-w-xs font-semibold">
            Региональный центр обработки информации ЕГЭ и мониторинга качества образования
          </p>
        </div>
        <div>
          <h2 className="text-base">Горячая линия ЕГЭ</h2>
          <a href={HOTLINE.href} className="my-1 block text-xl font-semibold hover:underline">
            {HOTLINE.label}
          </a>
          <p className="text-on-brand">{HOTLINE.hours}</p>
        </div>
        <nav aria-labelledby="footer-sections">
          <h2 id="footer-sections" className="text-base">
            Разделы
          </h2>
          <ul>
            {SECTIONS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1 underline underline-offset-4">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-base">Сотрудникам</h2>
          <Link href={ROUTES.login} className="inline-block py-1 underline underline-offset-4">
            Рабочие кабинеты
          </Link>
        </div>
      </Container>
    </footer>
  );
}
