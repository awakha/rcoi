import { z } from 'zod';

const apiErrorSchema = z.object({
  data: z.object({
    message: z.string(),
    fields: z.record(z.string(), z.string()).optional(),
  }),
});

/** Понятный текст ошибки: свой от сервера или запасной, если сервер не ответил */
export function getErrorMessage(
  error: unknown,
  fallback = 'Не получилось связаться с сервером. Попробуйте ещё раз',
): string {
  const parsed = apiErrorSchema.safeParse(error);
  return parsed.success ? parsed.data.data.message : fallback;
}

/** Ошибки по полям, чтобы показать их рядом с полями формы */
export function getFieldErrors(error: unknown): Record<string, string> {
  return apiErrorSchema.safeParse(error).data?.data.fields ?? {};
}
