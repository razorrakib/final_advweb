/*
Summary:
- Boots NestJS app
- Enables global ValidationPipe (DTO validation using class-validator)
- Enables CORS for frontend calls
*/
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strips unknown fields
      forbidNonWhitelisted: true, // error on unknown fields
      transform: true, // auto-transform payload types
    }),
  );

  await app.listen(process.env.PORT || 3000);
}
bootstrap();
