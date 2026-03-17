import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { GetUsersResponseDto } from './dto/get-users.dto copy';
import { GetFriendDto } from './dto/get-friend.dto';
import { PostFriendParamDto } from './dto/post-friend.dto';
import { PostResponseFriendParamDto } from './dto/response-friend.dto';
import { GetUserParamDto } from './dto/get-user.dto';
import { NotifyService } from 'src/notify/notify.service';

// Controller permettant la vérification des données avant le traitement
@Controller('me')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getUser(@Req() req: Request): Promise<GetUsersResponseDto | null> {
    return this.userService.getUser((req as any).user.id);
  }
}

@Controller('users')
export class UsersController {
  constructor(
    private readonly userService: UserService,
    private readonly notifyService: NotifyService,
  ) {}

  @Get()
  async getAllFriends(@Req() req: Request): Promise<GetFriendDto | null> {
    return await this.userService.getAllFriends((req as any).user.id);
  }

  @Get(':userId')
  async getUser(@Param() params: GetUserParamDto) {
    return await this.userService.getUser(params.userId);
  }

  @Post('send')
  async sendFriendRequest(
    @Body() params: PostFriendParamDto,
    @Req() req: Request,
  ) {
    const identifier = decodeURIComponent(params.identifier);
    const targetUserSend = await this.userService.sendFriendRequest(
      (req as any).user.id,
      identifier,
    );
    await this.notifyService.addNotification(
      (req as any).user.id,
      targetUserSend.userId,
      'friend_request',
    );
    return targetUserSend;
  }

  @Post('response')
  async responseFriendRequest(
    @Body() params: PostResponseFriendParamDto,
    @Req() req: Request,
  ) {
    await this.userService.responseFriendRequest(
      (req as any).user.id,
      params.senderId,
      params.accept,
    );
  }
}
