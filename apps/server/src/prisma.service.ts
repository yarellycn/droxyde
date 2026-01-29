import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

//Service Prisma - Gère toutes les connexions à la base de données PostgreSQL.
//Appelé automatiquement par NestJS lors de l'initialisation de l'application.

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {

    //connectionString = Configure la connexion à PostgreSQL via un pool de connexions pour optimiser les performances.

    const pool = new Pool({ connectionString: process.env.DATABASE_URL });

    //Adaptateur qui fait le pont entre Prisma et PostgreSQL

    const adapter = new PrismaPg(pool);
    super({ adapter });
  }
}
