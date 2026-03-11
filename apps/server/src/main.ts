import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

//Fonction principale qui démarre l'application NestJS.

//NestFactory.create() construit toute l'application à partir de AppModule

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false, // Requis pour fonctionner avec betterAuth
  });

  // Set global prefix to /api
  app.setGlobalPrefix('api');

  // Activer CORS pour que Next.js puisse appeler l'API
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // Configuration Swagger
  // Swagger = Une page web automatique qui liste tous tes endpoints
  // et permet de les tester directement dans le navigateur

  const config = new DocumentBuilder()
    .setTitle('Discord Clone API')
    .setDescription('API documentation for Discord Clone')
    .setVersion('1.0')
    .addTag('user')
    .addTag('servers')
    .addTag('channels')
    .addTag('messages')
    .build();

  // DocumentBuilder crée la configuration de la page Swagger
  // Crée le document Swagger en scannant tous les controllers de l'app

  const document = SwaggerModule.createDocument(app, config);

  // Active Swagger sur l'URL : http://localhost:3001/api
  SwaggerModule.setup('docs', app, document);

  // Lance le serveur sur le port défini dans .env

  await app.listen(process.env.PORT ?? 3001);

  // ?? 3001 = si PORT n'existe pas, utilise 3001 par défaut

  console.log(
    `Application is running on: http://localhost:${process.env.PORT ?? 3001}`,
  );
  console.log(
    `Swagger UI: http://localhost:${process.env.PORT ?? 3001}/api/doc`,
  );
}
bootstrap();
