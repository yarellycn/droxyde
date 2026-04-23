import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { UserService } from './user.service';
import { GetUsersResponseDto } from './dto/get-users.dto copy';
import { GetFriendPendingDto, GetFriendWaitingDto } from './dto/get-friend.dto';
import { PostFriendParamDto } from './dto/post-friend.dto';
import { PostResponseFriendParamDto } from './dto/response-friend.dto';
import { GetUserIdentifierDto, GetUserParamDto } from './dto/get-user.dto';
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

  @Get(':identifier')
  async getUserByIdentifier(
    @Param() params: GetUserIdentifierDto,
  ): Promise<GetUsersResponseDto | null> {
    return this.userService.getUserByIdentifier(params.identifier);
  }
}

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) {}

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
  async getFriend(@Req() req: AuthenticatedRequest) {
    return await this.userService.getFriend(req.user.id);
  }

  @Get('waiting')
  async getWaitingFriends(
    @Req() req: AuthenticatedRequest,
  ): Promise<GetFriendWaitingDto | null> {
    return await this.userService.getWaitingFriends(req.user.id);
  }

  @Get('pending')
  async getPendingFriends(
    @Req() req: AuthenticatedRequest,
  ): Promise<GetFriendPendingDto | null> {
    return await this.userService.getPendingFriends(req.user.id);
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

    return targetUserSend;
  }

  @Post('accept')
  async responseFriendRequest(
    @Body() params: PostResponseFriendParamDto,
    @Req() req: AuthenticatedRequest,
  ) {
    await this.userService.responseFriendRequest(req.user.id, params.senderId);
  }

  @Delete('decline/:senderId')
  async declineFriendRequest(
    @Param() params: PostResponseFriendParamDto,
    @Req() req: AuthenticatedRequest,
  ) {
    await this.userService.declineFriendRequest(req.user.id, params.senderId);
  }

  @Delete('remove/:senderId')
  async removeFriend(
    @Param() params: PostResponseFriendParamDto,
    @Req() req: AuthenticatedRequest,
  ) {
    await this.userService.removeFriend(req.user.id, params.senderId);
  }
}
