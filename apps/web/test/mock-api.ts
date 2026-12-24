type Reply = unknown | ((body: unknown) => unknown);

export class ApiFailure {
  constructor(
    readonly status: number,
    readonly body: { message: string; fields?: Record<string, string> },
  ) {}
}

/**
 * Подменяет сервер: ключ «GET /api/schools/7», значение ответ или функция от тела запроса.
 * Незнакомый запрос роняет тест, чтобы лишние обращения были заметны.
 */
export function mockApi(routes: Record<string, Reply>) {
  const calls: string[] = [];

  globalThis.fetch = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    const { pathname, search } = new URL(request.url);
    const key = `${request.method} ${pathname}`;
    calls.push(key + search);
    if (!(key in routes)) throw new Error(`Неожиданный запрос: ${key}`);

    const reply = routes[key];
    const text = await request.text();
    const data = typeof reply === 'function' ? reply(text ? JSON.parse(text) : undefined) : reply;
    if (data instanceof ApiFailure) return Response.json(data.body, { status: data.status });
    return data === undefined ? new Response(null, { status: 204 }) : Response.json(data);
  });

  return calls;
}
