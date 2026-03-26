import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  ForbiddenException,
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
import type { AuthenticatedRequest } from '@repo/types';
import { ParamRoleDto } from 'src/role/dto/add-role.dto';
import { UserService } from 'src/user/user.service';

// Controller permettant la vérification des données avant le traitement

@Controller('server')
export class ServerController {
  constructor(private readonly serverService: ServerService) {}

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
    private readonly userService: UserService,
  ) {}

  @Post()
  async addServer(
    @Body() addServerDto: AddServerRequeteDto,
    @Req() req: AuthenticatedRequest,
  ) {
    const server = await this.serverService.addServer(addServerDto);
    const addUserDto: AddUserToServerRequeteDto = { serverId: server.id };
    const user = await this.userService.getUser(req.user.id);

    if (user == null) return;

    await this.roleService.assignRole(
      server.id,
      req.user.id,
      user.name,
      'Admin',
    );
    return await this.serverService.addUserToServer(
      addUserDto.serverId,
      req.user.id,
    );
  }

  @Get()
  async getServerForUser(
    @Req() req: AuthenticatedRequest,
  ): Promise<GetServerForUser[]> {
    return await this.serverService.getServerForUser(req.user.id);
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
    return await this.serverService.updateServer(
      params.id,
      updateServerRequeteDto,
    );
  }

  @Delete(':id')
  async deleteServer(@Param() params: DeleteServerParamDto) {
    await this.serverService.deleteServer(params.id);
    return { success: true };
  }

  @Post(':serverId/join')
  async addUserToServer(
    @Param() params: AddUserToServerRequeteDto,
    @Req() req: AuthenticatedRequest,
  ) {
    const user = await this.userService.getUser(req.user.id);

    if (user == null) return;

    await this.roleService.assignRole(
      params.serverId,
      req.user.id,
      user.name,
      'Membre',
    );
    await this.serverService.addUserToServer(params.serverId, req.user.id);
  }

  @Post(':serverId/leave')
  async removeUserFromServer(
    @Param() params: AddUserToServerRequeteDto,
    @Req() req: AuthenticatedRequest,
  ) {
    const roleList = await this.serverService.getRolesOfServer(params.serverId);

    for (const prev of roleList) {
      for (const prv of prev.roles) {
        await this.userService.unassign(req.user.id, prv.id);
      }
    }

    return await this.serverService.removeUserFromServer(
      params.serverId,
      req.user.id,
    );
  }

  @Get('/roles/:serverId')
  async getRolesOfServer(@Param() params: ParamRoleDto) {
    return this.serverService.getRolesOfServer(params.serverId);
  }

  @Get(':id')
  async getUsersToServer(
    @Param() params: GetUsersToServerResponseDto,
  ): Promise<GetUsersToServerResponseDto | null> {
    return await this.serverService.getUsersToServer(params.id);
  }

  @Get(':id/access')
  async checkServerAccess(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    const hasAccess = await this.serverService.userHasAccessToServer(
      id,
      req.user.id,
    );

    if (!hasAccess) {
      throw new ForbiddenException('You are not a member of this server');
    }

    return { access: true };
  }
}
