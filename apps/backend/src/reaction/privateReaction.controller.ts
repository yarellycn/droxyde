import { Controller, Post, Delete, Get, Param, Req } from '@nestjs/common';
import { PrivateReactionService } from './privateReaction.service';
import type { AuthenticatedRequest } from '@repo/types';

@Controller('messages/private')
export class PrivateReactionController {
  constructor(
    private readonly privateReactionService: PrivateReactionService,
  ) {}

  @Post(':messageId/reactions/:emoji')
  async addReaction(
    @Param('messageId') messageId: string,
    @Param('emoji') emoji: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.privateReactionService.addReaction(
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
    return await this.privateReactionService.removeReaction(
      messageId,
      req.user.id,
      emoji,
    );
  }

  @Get(':messageId/reactions')
  async getReactions(@Param('messageId') messageId: string) {
    return await this.privateReactionService.getReactions(messageId);
  }
}
