import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { GetUsersResponseDto } from './dto/get-users.dto copy';
import { GetFriendDto } from './dto/get-friend.dto';
import { PostFriendParamDto } from './dto/post-friend.dto';
import { PostResponseFriendParamDto } from './dto/response-friend.dto';
import { GetUserParamDto } from './dto/get-user.dto';
import { NotifyService } from 'src/notify/notify.service';
import type { AuthenticatedRequest } from '@repo/types';
import { RoleRequestDTO } from './dto/delete-user.dto';

// Controller permettant la vérification des données avant le traitement
@Controller('me')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getUser(
    @Req() req: AuthenticatedRequest,
  ): Promise<GetUsersResponseDto | null> {
    return this.userService.getUser(req.user.id);
  }
}

@Controller('users')
export class UsersController {
  constructor(
    private readonly userService: UserService,
    private readonly notifyService: NotifyService,
  ) {}

  @Post('role/assign/:roleId/:userId')
  async assignRole(
    @Req() req: AuthenticatedRequest,
    @Param() params: RoleRequestDTO,
  ) {
    await this.userService.assignRole(params.userId, params.roleId);
  }

  @Post('role/unassign/:roleId/:userId')
  async unassign(
    @Req() req: AuthenticatedRequest,
    @Param() params: RoleRequestDTO,
  ) {
    await this.userService.unassign(params.userId, params.roleId);
  }

  @Get()
  async getAllFriends(
    @Req() req: AuthenticatedRequest,
  ): Promise<GetFriendDto | null> {
    return await this.userService.getAllFriends(req.user.id);
  }

  @Get(':userId')
  async getUser(@Param() params: GetUserParamDto) {
    return await this.userService.getUser(params.userId);
  }

  @Post('send')
  async sendFriendRequest(
    @Body() params: PostFriendParamDto,
    @Req() req: AuthenticatedRequest,
  ) {
    const identifier = decodeURIComponent(params.identifier);
    const targetUserSend = await this.userService.sendFriendRequest(
      req.user.id,
      identifier,
    );
    await this.notifyService.addNotification(
      req.user.id,
      targetUserSend.userId,
      'friend_request',
    );
    return targetUserSend;
  }

  @Post('response')
  async responseFriendRequest(
    @Body() params: PostResponseFriendParamDto,
    @Req() req: AuthenticatedRequest,
  ) {
    await this.userService.responseFriendRequest(
      req.user.id,
      params.senderId,
      params.accept,
    );
  }
}
