import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configuration Swagger
  const config = new DocumentBuilder()
    .setTitle('Discord Clone API')
    .setDescription('API documentation for Discord Clone')
    .setVersion('1.0')
    .addTag('users')
    .addTag('servers')
    .addTag('channels')
    .addTag('messages')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  
  await app.listen(process.env.PORT ?? 3001);
  console.log(`Application is running on: http://localhost:${process.env.PORT ?? 3001}`);
  console.log(`Swagger UI: http://localhost:${process.env.PORT ?? 3001}/api`);
}
bootstrap();