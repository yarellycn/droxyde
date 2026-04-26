import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { ReputationService } from './reputation.service';
import type { AuthenticatedRequest } from '@repo/types';

@Controller('reputation')
export class ReputationController {
  constructor(private readonly reputationService: ReputationService) {}

  @Post(':toUserId')
  async vote(
    @Param('toUserId') toUserId: string,
    @Body() body: { value: number },
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.reputationService.vote(req.user.id, toUserId, body.value);
  }

  @Get(':userId')
  async getReputation(@Param('userId') userId: string) {
    return this.reputationService.getReputation(userId);
  }

  @Get(':toUserId/my-vote')
  async getMyVote(
    @Param('toUserId') toUserId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.reputationService.getMyVote(req.user.id, toUserId);
  }
}
