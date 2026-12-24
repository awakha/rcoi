import localFont from 'next/font/local';

/** Шрифт лежит у нас, сайт не обращается к Google Fonts */
export const golos = localFont({
  src: [
    { path: './golos-text-cyrillic-wght-normal.woff2', weight: '400 900' },
    { path: './golos-text-latin-wght-normal.woff2', weight: '400 900' },
  ],
  variable: '--font-golos',
  display: 'swap',
});
