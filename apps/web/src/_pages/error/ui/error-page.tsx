'use client';

import { HOTLINE } from '@/shared/config';
import { Button, Lead, Page } from '@/shared/ui';

/** Меню остаётся на месте, перезагружается только содержимое страницы */
export function ErrorPage({ onRetry }: { onRetry: () => void }) {
  return (
    <Page className="justify-items-start py-section">
      <h1>Страница не загрузилась</h1>
      <Lead>
        Мы не получили ответ от сервера. Попробуйте ещё раз через минуту или позвоните на горячую
        линию: {HOTLINE.label}.
      </Lead>
      <Button onClick={onRetry}>Попробовать ещё раз</Button>
    </Page>
  );
}
