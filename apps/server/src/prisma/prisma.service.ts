import { Injectable } from '@nestjs/common';
import { PrismaClient } from './generated/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaPg({
      connectionString: "postgresql://postgres:postgres@127.0.0.1:54322/postgres",
    });
    super({ adapter });
  }
}
