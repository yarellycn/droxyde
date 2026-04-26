import { Controller, Post, Delete, Get, Param, Req } from '@nestjs/common';
import { ReactionService } from './reaction.service';
import type { AuthenticatedRequest } from '@repo/types';

@Controller('messages')
export class ReactionController {
  constructor(private readonly reactionService: ReactionService) {}

  @Post(':messageId/reactions/:emoji')
  async addReaction(
    @Param('messageId') messageId: string,
    @Param('emoji') emoji: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.reactionService.addReaction(
      messageId,
      req.user.id,
      emoji,
    );
  }

  @Delete(':messageId/reactions/:emoji')
  async removeReaction(
    @Param('messageId') messageId: string,
    @Param('emoji') emoji: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.reactionService.removeReaction(
      messageId,
      req.user.id,
      emoji,
    );
  }

  @Get(':messageId/reactions')
  async getReactions(@Param('messageId') messageId: string) {
    return await this.reactionService.getReactions(messageId);
  }
}
