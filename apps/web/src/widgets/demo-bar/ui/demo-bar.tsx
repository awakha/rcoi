import { IS_DEMO } from '@/shared/config';

export function DemoBar() {
  if (!IS_DEMO) return null;

  return (
    <p className="bg-deep px-gutter py-2 text-center text-sm text-on-brand">
      Демоверсия, не официальный сайт. Данные вымышлены, кроме расписания экзаменов и баллов.
    </p>
  );
}
