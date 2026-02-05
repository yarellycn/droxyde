import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { GetUserResponseDto } from './dto/get-user.dto';
import { GetUsersResponseDto } from './dto/get-users.dto copy';
import { UpdateUsersRequeteDto } from './dto/update-user.dto';
import { DeleteUserRequeteDto } from './dto/delete-user.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('auth')
export class UserController {
  constructor(private readonly userService: UserService) {}
  
  @Get()
  async getAllUsers(): Promise<GetUsersResponseDto[]> {
    return this.userService.getAllUser();
  }
  
  @Get(':id')
  async getUser(@Param(':id') id: string): Promise<GetUserResponseDto | null> {
    return this.userService.getUser(id);
  }

  @Patch(':id')
  async updateUser(
    @Param(':id') id: string,
    @Body() data: Partial<UpdateUsersRequeteDto>,
  ) {
    this.userService.updateUser(id, data);
  }

  @Delete(":id")
  async deleteUser(@Param(':id') deleteUserRequeteDto: DeleteUserRequeteDto) {
    this.userService.deleteUser(deleteUserRequeteDto);
  }
}