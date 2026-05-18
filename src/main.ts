// ─────────────────────────────────────────────────────────────
// main.ts
// Entry point. Enables global DTO validation and CORS for Next.js.
// ─────────────────────────────────────────────────────────────
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // class-validator runs on every incoming request body
  // whitelist: true silently strips any extra fields not in the DTO
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Allow Next.js frontend to call this API
  app.enableCors({ origin: 'http://localhost:3000' });

  await app.listen(3001);
  console.log('Backend running on http://localhost:3001');
}
bootstrap();
