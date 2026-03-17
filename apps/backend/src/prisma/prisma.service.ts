import { Injectable } from '@nestjs/common';
import { PrismaClient } from './generated/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const connectionString =
      process.env.DATABASE_URL ??
      'postgresql://postgres:postgres@127.0.0.1:54332/postgres';
    const adapter = new PrismaPg({ connectionString });
    super({ adapter });
  }
} 