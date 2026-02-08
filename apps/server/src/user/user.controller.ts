import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { GetUserResponseDto } from './dto/get-user.dto';
import { GetUsersResponseDto } from './dto/get-users.dto copy';

// Controller permettant la vérification des données avant le traitement

@Controller('me')
export class UserController {
  constructor(private readonly userService: UserService) {}
  
  @Get()
  async getUser(@Req() req: Request): Promise<GetUsersResponseDto | null> {
    return this.userService.getUser((req as any).user.id);
  }
}