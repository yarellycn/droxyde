import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { RoleService } from './role.service';
import {
  GetUsersFromRole,
  GetUsersFromServer,
  UpdateRole,
} from 'src/server/dto/get-servers.dto';

@Controller('role')
export class RolesController {
  constructor(private readonly roleService: RoleService) {}
  @Post(':serverId')
  async createRole(
    @Param() params: GetUsersFromServer,
    @Body() body: GetUsersFromServer,
  ) {
    const roleList = await this.roleService.getRoleFromServer(params.serverId);

    return await this.roleService.createRole(
      params.serverId,
      body.name,
      roleList.length,
    );
  }

  @Patch('add/:roleId')
  async addUserToRole(
    @Param() params: GetUsersFromRole,
    @Body() body: GetUsersFromRole,
  ) {
    return await this.roleService.addUserToRole(body.userId, params.roleId);
  }

  @Patch('remove/:roleId')
  async removeUserToRole(
    @Param() params: GetUsersFromRole,
    @Body() body: GetUsersFromRole,
  ) {
    return await this.roleService.removeUserToRole(body.userId, params.roleId);
  }

  @Patch('update/:roleId')
  async updateRoleData(
    @Param() params: GetUsersFromRole,
    @Body() body: Partial<UpdateRole>,
  ) {
    return await this.roleService.updateRoleData(params.roleId, body);
  }

  @Get(':serverId')
  async getRoleFromServer(@Param() params: GetUsersFromServer) {
    return await this.roleService.getRoleFromServer(params.serverId);
  }

  @Delete(':roleId')
  async deleteRole(@Param() params: GetUsersFromServer) {
    return await this.roleService.deleteRole(params.roleId);
  }
}
