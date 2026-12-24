/** Меняет тему так, что новая раскрывается кругом от кнопки. Без поддержки меняет сразу */
export function revealFrom(element: Element, update: () => void) {
  const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || isCalm) {
    update();
    return;
  }

  const { left, top, width, height } = element.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  document
    .startViewTransition(update)
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 450, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {
      // Переход прервали новым нажатием, тема всё равно переключится
    });
}
