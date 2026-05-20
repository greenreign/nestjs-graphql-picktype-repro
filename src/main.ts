import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
  console.log('App started successfully — schema built without errors');
  await app.close();
}

bootstrap().catch((err) => {
  console.error('App failed to start:', err.message);
  process.exit(1);
});
