import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { BanService } from './ban.service';
import { BanUserDTO } from './dto/add-ban.dto';
import type { AuthenticatedRequest } from '@repo/types';
import { UserService } from 'src/user/user.service';

@Controller('ban')
export class BanController {
  constructor(
    private readonly banService: BanService,
    private readonly userService: UserService,
  ) {}

  @Post(':serverId/:userId')
  async banUser(@Param() params: BanUserDTO, @Body() body: BanUserDTO) {
    const user = await this.userService.getUser(params.userId);
    const checkBan = await this.banService.checkUserBan(
      params.serverId,
      params.userId,
    );

    if (!user) return null;

    if (checkBan.length === 0) {
      await this.banService.banUser(
        params.userId,
        params.serverId,
        body.expireAt,
        user.name,
      );
    }

    return { exists: checkBan.length === 0 };
  }

  @Delete(':serverId/:userId')
  async unbanUser(@Param() params: BanUserDTO) {
    return await this.banService.unbanUser(params.serverId, params.userId);
  }

  @Get(':serverId')
  async checkUserBan(
    @Param() params: BanUserDTO,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.banService.checkUserBan(params.serverId, req.user.id);
  }

  @Get('list/:serverId')
  async userBanList(@Param() params: BanUserDTO) {
    return await this.banService.userBanList(params.serverId);
  }
}
