import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { env } from './config/env.js';
import { configureApp } from './create-app.js';

const app = await NestFactory.create(AppModule, { bufferLogs: true });
configureApp(app);

if (!env.isProduction) {
  const config = new DocumentBuilder().setTitle('API сайта РЦОИ').setVersion('1.0').build();
  SwaggerModule.setup('api/docs', app, () => SwaggerModule.createDocument(app, config));
}

await app.listen(env.API_PORT);
