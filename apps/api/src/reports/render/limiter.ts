/** Пускает не больше max задач одновременно, остальные ждут своей очереди */
export function createLimiter(max: number) {
  const queue: (() => void)[] = [];
  let active = 0;

  return async function run<Result>(task: () => Promise<Result>): Promise<Result> {
    if (active >= max) await new Promise<void>((resolve) => queue.push(resolve));
    else active += 1;

    try {
      return await task();
    } finally {
      // Место сразу переходит следующему в очереди, поэтому счётчик не меняется
      const next = queue.shift();
      if (next) next();
      else active -= 1;
    }
  };
}
