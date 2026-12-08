import { NestFactory } from '@nestjs/core';
import { AppModule} from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({ origin: true, Credentials: true})
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true
    })
  )
  
  await app.listen(process.env.PORT ?? 3001);


}
await bootstrap();
