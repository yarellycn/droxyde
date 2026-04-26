import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReputationService {
  constructor(private prisma: PrismaService) {}

  async vote(fromUserId: string, toUserId: string, value: number) {
    return await this.prisma.reputation.upsert({
      where: { fromUserId_toUserId: { fromUserId, toUserId } },
      create: { fromUserId, toUserId, value },
      update: { value },
    });
  }

  async getReputation(userId: string) {
    const votes = await this.prisma.reputation.findMany({
      where: { toUserId: userId },
      select: { value: true },
    });

    const score = votes.reduce((acc, v) => acc + v.value, 0);
    const title =
      score > 0 ? 'Heroxydien' : score < 0 ? 'Darkoxydien' : 'Droxydien';

    return { score, title, votes: votes.length };
  }

  async getMyVote(fromUserId: string, toUserId: string) {
    return await this.prisma.reputation.findUnique({
      where: { fromUserId_toUserId: { fromUserId, toUserId } },
      select: { value: true },
    });
  }
}
