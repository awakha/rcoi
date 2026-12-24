import { existsSync } from 'node:fs';
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import EmbeddedPostgres from 'embedded-postgres';

const USER = 'rcoi';
const PASSWORD = 'rcoi';

/**
 * Запускает PostgreSQL из папки проекта. Отдельно устанавливать базу не нужно.
 * Данные остаются в указанной папке между запусками.
 */
export async function startLocalDb({ directory, port, database }) {
  // Временные файлы держим рядом: на Windows обычная папка может содержать русские буквы в пути
  const temporary = path.join(path.dirname(directory), 'tmp');
  await mkdir(temporary, { recursive: true });
  Object.assign(process.env, { TMPDIR: temporary, TEMP: temporary, TMP: temporary });

  const messages = [];
  const isNew = !existsSync(path.join(directory, 'PG_VERSION'));
  const postgres = new EmbeddedPostgres({
    databaseDir: directory,
    port,
    user: USER,
    password: PASSWORD,
    persistent: true,
    // PostgreSQL не запускается от root, в контейнере для него нужен отдельный пользователь
    createPostgresUser: process.getuid?.() === 0,
    // Одинаковая сортировка и поиск без учёта регистра на любом компьютере
    initdbFlags: [
      '--encoding=UTF8',
      '--locale=C',
      '--locale-provider=builtin',
      '--builtin-locale=C.UTF-8',
    ],
    postgresFlags: ['-c', 'listen_addresses=127.0.0.1'],
    onLog: (message) => messages.push(String(message)),
    onError: (message) => messages.push(String(message)),
  });

  try {
    if (isNew) await postgres.initialise();
    await postgres.start();
    if (isNew) await postgres.createDatabase(database);
  } catch (error) {
    // Наполовину созданная база мешала бы следующему запуску
    if (isNew) await rm(directory, { recursive: true, force: true });
    const details = messages.slice(-5).join('\n');
    throw new Error(`Не получилось запустить базу данных на порту ${port}.\n${details}`, {
      cause: error,
    });
  }

  return {
    url: `postgresql://${USER}:${PASSWORD}@127.0.0.1:${port}/${database}`,
    stop: () => postgres.stop(),
  };
}
