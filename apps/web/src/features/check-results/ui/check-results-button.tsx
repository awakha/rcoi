'use client';

import { useState } from 'react';
import { CHECK_EGE_URL } from '@/shared/config';
import { Button, ButtonAnchor, Dialog } from '@/shared/ui';

/**
 * Официальный сервис результатов в окне на сайте.
 * Человек вводит данные прямо в нём: наш сайт их не видит и не хранит.
 * Разрешает ли сервис показ на чужих сайтах, решает его владелец, поэтому
 * кнопка перехода на официальный сайт видна всегда.
 */
export function CheckResultsButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="white"
        onClick={() => setIsOpen(true)}
        className="enabled:hover:border-ice enabled:hover:bg-ice"
      >
        Проверить результаты ЕГЭ
      </Button>
      <Dialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        caption="Сервис checkege.rustest.ru"
        title="Результаты ЕГЭ"
        description="Это официальный сервис. Данные вы вводите в нём, наш сайт их не видит."
        className="max-w-240"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-tint p-4">
          <p>Окно пустое или не открывается?</p>
          <ButtonAnchor variant="outline" size="sm" href={CHECK_EGE_URL}>
            Открыть официальный сайт
          </ButtonAnchor>
        </div>
        <iframe
          src={CHECK_EGE_URL}
          title="Официальный сервис результатов ЕГЭ"
          // Сервису не нужно знать, с какой страницы его открыли
          referrerPolicy="no-referrer"
          sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
          className="h-[min(65vh,44rem)] w-full rounded-md border border-line bg-white"
        />
      </Dialog>
    </>
  );
}
