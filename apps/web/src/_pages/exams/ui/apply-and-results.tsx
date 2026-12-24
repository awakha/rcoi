import Link from 'next/link';
import { CHECK_EGE_URL, ROUTES } from '@/shared/config';
import { Container } from '@/shared/ui';

export function ApplyAndResults() {
  return (
    <section className="py-section">
      <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-12">
        <div id="apply" className="grid content-start justify-items-start gap-3">
          <h2 className="text-2xl">Как записаться</h2>
          <p>
            <strong>ЕГЭ: до 1 февраля.</strong> Заявление с выбранными предметами подают в своей
            школе. Запись через Госуслуги работает не во всех регионах, для республики это уточнит
            РЦОИ.
          </p>
          <p>
            Допуск к ЕГЭ даёт итоговое сочинение: дополнительные дни 3 февраля и 14 апреля. Допуск к
            ОГЭ даёт итоговое собеседование: 10 февраля, дополнительно 10 марта и 19 апреля.
          </p>
          <Link href={ROUTES.documents} className="py-2 font-semibold text-link">
            Бланки заявлений
          </Link>
        </div>
        <div id="results" className="grid content-start justify-items-start gap-3">
          <h2 className="text-2xl">Результаты и апелляция</h2>
          <p>
            Результаты ЕГЭ можно посмотреть по паспорту или коду регистрации. Хватает ли их,
            подскажет таблица{' '}
            <Link href={ROUTES.scores} className="text-link">
              минимальных баллов
            </Link>
            .
          </p>
          <p>
            <strong>Нарушили порядок:</strong> апелляцию подают в день экзамена, не выходя из
            пункта. <strong>Не согласны с баллами:</strong> в течение двух рабочих дней после
            официального дня объявления результатов, в своей школе.
          </p>
          <a
            href={CHECK_EGE_URL}
            target="_blank"
            rel="noreferrer"
            className="py-2 font-semibold text-link"
          >
            Проверить результаты ЕГЭ
          </a>
        </div>
      </Container>
    </section>
  );
}
