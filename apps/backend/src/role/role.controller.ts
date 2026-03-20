import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { RoleService } from './role.service';
import { AddRoleDto, ParamRoleDto, ServerParamDto } from './dto/add-role.dto';

@Controller('role')
export class RolesController {
  constructor(private readonly roleService: RoleService) {}

  @Delete(':id')
  async deleteRole(@Param() params: ParamRoleDto) {
    return await this.roleService.deleteRole(params.id);
  }
}

@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post(':serverId')
  async addRole(@Body() body: AddRoleDto, @Param() params: ServerParamDto) {
    await this.roleService.addRole(params.serverId, body.name);
  }
}
