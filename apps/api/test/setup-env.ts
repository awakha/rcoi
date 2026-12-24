// Jest не умеет загружать ESM-пакеты NestJS из CommonJS по кругу, поэтому загружаем их заранее
import '@nestjs/common';
import '@nestjs/core';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
process.env.WEB_ORIGIN = 'http://localhost:3000';
process.env.STORAGE_DIR = path.join(tmpdir(), 'rcoi-test-storage');
