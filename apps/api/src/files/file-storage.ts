import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { Injectable } from '@nestjs/common';
import type { FileFormat } from '@rcoi/contracts';
import { env } from '../config/env.js';

/**
 * Файлы лежат в папке на сервере под случайными именами.
 * Чтобы перейти на облачное хранилище, достаточно заменить этот класс.
 */
@Injectable()
export class FileStorage {
  private readonly directory = path.resolve(env.STORAGE_DIR);

  async save(content: Buffer, format: FileFormat): Promise<string> {
    const key = `${randomUUID()}.${format}`;
    await mkdir(this.directory, { recursive: true });
    await writeFile(path.join(this.directory, key), content);
    return key;
  }

  read(key: string): Promise<Buffer> {
    return readFile(path.join(this.directory, path.basename(key)));
  }

  async delete(key: string): Promise<void> {
    await rm(path.join(this.directory, path.basename(key)), { force: true });
  }
}
