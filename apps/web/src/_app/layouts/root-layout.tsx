import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { IS_DEMO } from '@/shared/config';
import { Toaster } from '@/shared/ui';
import { golos } from '../fonts/golos';
import { StoreProvider } from '../state/store-provider';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'РЦОИ Чеченской Республики: ЕГЭ и ОГЭ',
    template: '%s | РЦОИ Чеченской Республики',
  },
  description:
    'Расписание ЕГЭ и ОГЭ, минимальные баллы, карта пунктов проведения экзаменов и документы в Чеченской Республике.',
  // Демоверсия с примерными данными не должна попасть в поиск
  robots: IS_DEMO ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: [{ color: '#00447b' }],
};

/** Ставит тему и размер до первой отрисовки, поэтому страница не мигает */
const APPEARANCE_SCRIPT = `for (const name of ['theme', 'size']) {
  try {
    const value = localStorage.getItem('rcoi-' + name);
    if (value) document.documentElement.dataset[name] = value;
  } catch {}
}`;

export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ru"
      className={golos.variable}
      // Якоря прокручиваются плавно, а новая страница сразу открывается сверху
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        <StoreProvider>
          {children}
          <Toaster />
        </StoreProvider>
      </body>
    </html>
  );
}
