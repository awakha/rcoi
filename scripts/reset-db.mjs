/** Удаляет местную базу данных. При следующем запуске она создастся заново с примерными данными */
import { rm } from 'node:fs/promises';
import path from 'node:path';

await rm(path.join(import.meta.dirname, '../.data/db'), { recursive: true, force: true });
console.info('База удалена. Запустите pnpm dev, она создастся заново.');
