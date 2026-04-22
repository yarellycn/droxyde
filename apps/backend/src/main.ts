import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
// import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Request, Response, NextFunction, json, urlencoded } from 'express';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

//Fonction principale qui démarre l'application NestJS.
//NestFactory.create() construit toute l'application à partir de AppModule

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false, // Requis pour fonctionner avec betterAuth
  });

  // Décommenter pour activer les DTO (inutilisés actuellement)
  // app.useGlobalPipes(new ValidationPipe());

  // Set global prefix to /api
  app.setGlobalPrefix('api');

  // On active le JSON pour toutes les routes SAUF celles de l'auth
  app.use((req: Request, res: Response, next: NextFunction) => {
    const isAuth = req.originalUrl.startsWith('/api/auth');
    const isMultipart = req.headers['content-type']?.includes(
      'multipart/form-data',
    );
    // Si la requête va vers /api/auth, on laisse BetterAuth gérer le flux brut (raw)
    if (isAuth || isMultipart) {
      next();
    } else {
      // Sinon, on parse le JSON normalement pour nos contrôleurs NestJS
      json()(req, res, next);
    }
  });

  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/static',
  });

  app.use(urlencoded({ extended: true }));

  // Activer CORS pour que Next.js puisse appeler l'API
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Configuration Swagger
  const config = new DocumentBuilder()
    .setTitle('Discord Clone API')
    .setDescription('API documentation for Discord Clone')
    .setVersion('1.0')
    .addTag('user')
    .addTag('servers')
    .addTag('channels')
    .addTag('messages')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const port = process.env.PORT ?? 3001;
  // Lance le serveur sur le port défini dans .env
  await app.listen(port, '0.0.0.0');

  // ?? 3001 = si PORT n'existe pas, utilise 3001 par défaut

  console.log(`Application is running on: http://localhost:${port}`);
  console.log(`Swagger UI: http://localhost:${port}/docs`);
}

void bootstrap();
