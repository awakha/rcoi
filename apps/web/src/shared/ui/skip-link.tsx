/** Первая ссылка страницы: с клавиатуры можно пропустить меню */
export function SkipLink() {
  return (
    <a
      href="#content"
      className="sr-only z-50 rounded-md bg-brand px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      К содержанию
    </a>
  );
}
