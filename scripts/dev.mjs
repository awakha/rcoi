/**
 * Запускает весь проект одной командой: базу данных, сервер и сайт.
 *
 * pnpm dev    режим разработки, правки в коде видны сразу
 * pnpm start  готовая сборка, страницы открываются быстрее
 */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import path from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { parseEnv } from 'node:util';
import { startLocalDb } from './local-db.mjs';

const ROOT = path.join(import.meta.dirname, '..');
const isProduction = process.argv.includes('--production');
const SITE_PORT = 3000;

const NEXT = 'node_modules/next/dist/bin/next';
const NEST = 'node_modules/@nestjs/cli/bin/nest.js';
const TSC = '../../node_modules/typescript/bin/tsc';

/** Папка и команда, которая работает, пока её не остановят */
const DEVELOPMENT_SERVICES = [
  ['packages/contracts', TSC, '-p', 'tsconfig.build.json', '--watch', '--preserveWatchOutput'],
  ['apps/api', NEST, 'start', '--watch', '--preserveWatchOutput'],
];
const PRODUCTION_SERVICES = [['apps/api', 'dist/main.js']];
const SITE = ['apps/web', NEXT, isProduction ? 'start' : 'dev', '--port', SITE_PORT];

const api = createSettings('apps/api');
createSettings('apps/web');

const apiPort = Number(api.API_PORT ?? 4000);

for (const port of [SITE_PORT, apiPort]) await checkPort(port);

const database = await startDatabase(api.DATABASE_URL);
const children = [];
let isStopping = false;
process.on('SIGINT', stop);
process.on('SIGTERM', stop);

try {
  await run('--filter', '@rcoi/contracts', '--filter', '@rcoi/api', 'build');
  if (isProduction) await run('--filter', '@rcoi/web', 'build');
  await run('--filter', '@rcoi/api', 'db:migrate');
  await run('--filter', '@rcoi/api', 'db:seed');

  for (const service of isProduction ? PRODUCTION_SERVICES : DEVELOPMENT_SERVICES) {
    keepRunning(...service);
  }
  // Сайт берёт данные у сервера, поэтому включается после него
  await waitForApi();
  keepRunning(...SITE);
  console.info(`\nСайт откроется через несколько секунд: http://localhost:${SITE_PORT}`);
  console.info('Остановить: Ctrl+C\n');
} catch (error) {
  console.error(`\n${error.message}`);
  await stop(1);
}

/** При первом запуске создаёт .env из образца и возвращает настройки */
function createSettings(folder) {
  const file = path.join(ROOT, folder, '.env');
  if (!existsSync(file)) copyFileSync(`${file}.example`, file);
  return { ...parseEnv(readFileSync(file, 'utf8')), ...process.env };
}

async function startDatabase(address) {
  const { hostname, port, pathname } = new URL(address);
  // Другой порт означает, что в .env указали свою базу
  if (hostname !== 'localhost' || port !== '5433') return null;

  console.info('Запускаем базу данных. В первый раз это занимает до минуты');
  return startLocalDb({
    directory: path.join(ROOT, '.data', 'db'),
    port: Number(port),
    database: pathname.slice(1),
  });
}

function checkPort(port) {
  return new Promise((resolve) => {
    const server = createServer();
    server.once('error', () => {
      console.error(`Порт ${port} занят. Закройте другую программу или прошлый запуск проекта.`);
      process.exit(1);
    });
    server.listen(port, () => server.close(resolve));
  });
}

async function waitForApi() {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const response = await fetch(`http://localhost:${apiPort}/api/health`).catch(() => null);
    if (response?.ok) return;
    await setTimeout(500);
  }
  throw new Error('Сервер не ответил за минуту. Причина написана выше.');
}

function run(...args) {
  return new Promise((resolve, reject) => {
    // На Windows pnpm это файл .cmd, его умеет запускать только оболочка
    const child = spawn(`pnpm ${args.join(' ')}`, { cwd: ROOT, stdio: 'inherit', shell: true });
    child.once('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Не получилось выполнить: pnpm ${args.join(' ')}`));
    });
  });
}

/** Запускает программу напрямую, без оболочки: так её можно надёжно остановить */
function keepRunning(folder, ...args) {
  const child = spawn(process.execPath, args.map(String), {
    cwd: path.join(ROOT, folder),
    stdio: 'inherit',
  });
  children.push(child);
  child.once('exit', () => stop(1));
}

async function stop(code) {
  if (isStopping) return;
  isStopping = true;

  await Promise.all(children.map(stopChild));
  await database?.stop();
  process.exit(typeof code === 'number' ? code : 0);
}

function stopChild(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  const isStopped = once(child, 'exit');
  // Windows не передаёт сигнал дочерним программам, поэтому закрываем всё дерево
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(child.pid), '/t', '/f']);
  else child.kill();
  return Promise.race([isStopped, setTimeout(5000)]);
}
