import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';  // ← Ajoute cette ligne
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';
import { UsersModule } from './users/users.module';


//MODULE = regroupe tout ce qui concerne l'App

@Module({
  imports: [
    ConfigModule.forRoot({  
      isGlobal: true,
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService]
})
export class AppModule {}
