import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from '@nestjs/common';
import { ServerService } from './server.service';
import { GetServersResponseDto } from './dto/get-servers.dto';
import { GetServerResponseDto } from './dto/get-server.dto';
import { UpdateServerParamDto, UpdateServerRequeteDto } from './dto/update-server.dto';
import { AddServerRequeteDto } from './dto/add-servers.dto';
import { GetServerForUser, PostServerForUser } from './dto/get-ServerForUser2.dto';
import { AddUserToServerRequeteDto } from './dto/add-UserToServerRequeteDto.dto';
import { RemoveUserFromServerRequeteDto } from './dto/remove-UserFromServerRequeteDto.dto';
import { GetUsersToServerResponseDto } from './dto/get-usersToServer.dto';
import { DeleteServerParamDto } from './dto/delete-servers.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('server')
export class ServerController {
  constructor(private readonly serverService: ServerService) {}

  @Get(':id')
  async getServer(@Param() params: GetServerResponseDto): Promise<GetServerResponseDto | null> {
    return this.serverService.getServer(params);
  }
}

@Controller('servers')
export class ServersController {
  constructor(private readonly serverService: ServerService) {}

  @Post()
  async addServer(
    @Body() addServerDto: AddServerRequeteDto,
    @Req() req: Request,
  ): Promise<PostServerForUser> {
    const server = await this.serverService.addServer(addServerDto);
    const addUserDto: AddUserToServerRequeteDto = { serverId: server.id, };
    return this.serverService.addUserToServer(addUserDto.serverId, (req as any).user.id);
  }

  @Get()
  async getServerForUser(@Req() req: Request): Promise<GetServerForUser[]> {
    return this.serverService.getServerForUser((req as any).user.id);
  }
  
  @Get()
  async getAllServers(): Promise<GetServersResponseDto[]> {
    return this.serverService.getAllServer();
  }

  @Patch(':id')
  async updateServer(
    @Body() updateServerRequeteDto: Partial<UpdateServerRequeteDto>,
    @Param() params: UpdateServerParamDto,
  ) {
    this.serverService.updateServer(params.id, updateServerRequeteDto);
  }

  @Delete(':id')
  async deleteServer(@Param() params: DeleteServerParamDto) {
    this.serverService.deleteServer(params.id);
  }

  @Get(':id/join')
  async addUserToServer(
    @Param() params: AddUserToServerRequeteDto,
    @Req() req: Request,
  ) {
    console.log(params.serverId, "\n", (req as any).user.id)
    this.serverService.addUserToServer(params.serverId, (req as any).user.id);
  }

  @Post(':id/leave')
  async removeUserFromServer(
    @Param() params: RemoveUserFromServerRequeteDto,
    @Req() req: Request,
  ) {
    this.serverService.removeUserFromServer(params.serverId, (req as any).user.id);
  }

  @Get(':id')
  async getUsersToServer(@Param() params: GetUsersToServerResponseDto): Promise<GetUsersToServerResponseDto | null> {
    return this.serverService.getUsersToServer(params.id);
  }
}