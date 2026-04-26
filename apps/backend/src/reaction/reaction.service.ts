import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReactionService {
  constructor(private prisma: PrismaService) {}

  async addReaction(messageId: string, userId: string, emoji: string) {
    return await this.prisma.reaction.upsert({
      where: { userId_messageId_emoji: { userId, messageId, emoji } },
      create: { messageId, userId, emoji },
      update: {},
    });
  }

  async removeReaction(messageId: string, userId: string, emoji: string) {
    return await this.prisma.reaction.delete({
      where: { userId_messageId_emoji: { userId, messageId, emoji } },
    });
  }

  async getReactions(messageId: string) {
    return await this.prisma.reaction.findMany({
      where: { messageId },
      select: { emoji: true, userId: true },
    });
  }
}
