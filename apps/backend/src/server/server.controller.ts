import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
} from '@nestjs/common';
import { ServerService } from './server.service';
import { GetServersResponseDto } from './dto/get-servers.dto';
import { GetServerResponseDto } from './dto/get-server.dto';
import {
  UpdateServerParamDto,
  UpdateServerRequeteDto,
} from './dto/update-server.dto';
import { AddServerRequeteDto } from './dto/add-servers.dto';
import { GetServerForUser } from './dto/get-ServerForUser2.dto';
import { AddUserToServerRequeteDto } from './dto/add-UserToServerRequeteDto.dto';
import { RemoveUserFromServerRequeteDto } from './dto/remove-UserFromServerRequeteDto.dto';
import { GetUsersToServerResponseDto } from './dto/get-usersToServer.dto';
import { DeleteServerParamDto } from './dto/delete-servers.dto';
import { RoleService } from 'src/role/role.service';
import { UserService } from 'src/user/user.service';

// Controller permettant la vérification des données avant le traitement

@Controller('server')
export class ServerController {
  constructor(private readonly serverService: ServerService) { }

  @Get(':id')
  async getServer(
    @Param() params: GetServerResponseDto,
  ): Promise<GetServerResponseDto | null> {
    return await this.serverService.getServer(params);
  }
}

@Controller('servers')
export class ServersController {
  constructor(
    private readonly serverService: ServerService,
    private readonly roleService: RoleService,
    private readonly userService: UserService,
  ) {}

  @Post()
  async addServer(
    @Body() addServerDto: AddServerRequeteDto,
    @Req() req: Request,
  ) {
    const server = await this.serverService.addServer(addServerDto);
    const addUserDto: AddUserToServerRequeteDto = { serverId: server.id, };
    const user = await this.userService.getUser((req as any).user.id);

    if (user == null) return;

    await this.roleService.assignRole(
      server.id,
      (req as any).user.id,
      user.name,
      'Admin',
    );
    return await this.serverService.addUserToServer(
      addUserDto.serverId,
      (req as any).user.id,
    );
  }

  @Get()
  async getServerForUser(@Req() req: Request): Promise<GetServerForUser[]> {
    return await this.serverService.getServerForUser((req as any).user.id);
  }

  @Get()
  async getAllServers(): Promise<GetServersResponseDto[]> {
    return await this.serverService.getAllServer();
  }

  @Patch(':id')
  async updateServer(
    @Body() updateServerRequeteDto: Partial<UpdateServerRequeteDto>,
    @Param() params: UpdateServerParamDto,
  ) {
    await this.serverService.updateServer(params.id, updateServerRequeteDto);
  }

  @Delete(':id')
  async deleteServer(@Param() params: DeleteServerParamDto) {
    await this.serverService.deleteServer(params.id);
  }

  @Post(':serverId/join')
  async addUserToServer(
    @Param() params: AddUserToServerRequeteDto,
    @Req() req: Request,
  ) {
    const user = await this.userService.getUser((req as any).user.id);

    if (user == null) return;

    await this.roleService.assignRole(
      params.serverId,
      (req as any).user.id,
      user.name,
      'Membre',
    );
    await this.serverService.addUserToServer(
      params.serverId,
      (req as any).user.id,
    );
  }

  @Post(':id/leave')
  async removeUserFromServer(
    @Param() params: RemoveUserFromServerRequeteDto,
    @Req() req: Request,
  ) {
    await this.roleService.deleteAllRoles(params.id, (req as any).user.id);
    await this.serverService.removeUserFromServer(
      params.id,
      (req as any).user.id,
    );
  }

  @Get(':id')
  async getUsersToServer(
    @Param() params: GetUsersToServerResponseDto,
  ): Promise<GetUsersToServerResponseDto | null> {
    return await this.serverService.getUsersToServer(params.id);
  }
}
