// apps/api/src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false, // Requis pour fonctionner avec betterAuth
  });

  // Activer CORS pour que Next.js puisse appeler l'API
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true
  });

  // On change le port par défaut (3000 -> 4000)
  await app.listen(3001);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
