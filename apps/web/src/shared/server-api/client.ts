import 'server-only';
import { cookies } from 'next/headers';
import { connection } from 'next/server';

const API_URL = `${process.env.INTERNAL_API_URL ?? 'http://localhost:4000'}/api`;
const CACHE_SECONDS = 60;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    path: string,
  ) {
    super(`Сервер ответил ${status} на ${path}`);
  }
}

/**
 * Открытые данные. Ответ хранится минуту и общий для всех посетителей,
 * поэтому в день экзамена до базы доходит один запрос вместо тысяч.
 */
export async function getPublic<Data>(path: string, tag: string): Promise<Data> {
  // Страница собирается по запросу, поэтому для сборки проекта сервер API не нужен
  await connection();
  return request(path, { next: { revalidate: CACHE_SECONDS, tags: [tag] } });
}

/** Данные вошедшего пользователя. Никогда не кешируются */
export async function getPrivate<Data>(path: string): Promise<Data> {
  const cookieStore = await cookies();
  return request(path, { cache: 'no-store', headers: { cookie: cookieStore.toString() } });
}

async function request<Data>(path: string, init: RequestInit): Promise<Data> {
  const response = await fetch(`${API_URL}${path}`, init);
  if (!response.ok) throw new ApiError(response.status, path);
  return response.json() as Promise<Data>;
}
