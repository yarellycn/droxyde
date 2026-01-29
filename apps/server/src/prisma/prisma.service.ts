import { Injectable } from '@nestjs/common';
<<<<<<<< HEAD:apps/server/src/prisma/prisma.service.ts
import { PrismaClient } from './generated/client';
========
import { PrismaClient } from '@prisma/client';
>>>>>>>> origin/crud:apps/server/src/prisma.service.ts
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });
    super({ adapter });
  }
}
