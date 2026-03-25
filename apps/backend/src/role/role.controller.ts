import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { RoleService } from './role.service';
import { AssignRoleDto, ParamRoleDto } from './dto/add-role.dto';
import { UserService } from 'src/user/user.service';
import type { AuthenticatedRequest } from '@repo/types';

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
  constructor(
    private readonly roleService: RoleService,
    private readonly userService: UserService,
  ) {}

  @Post(':serverId')
  async addRole(@Body() body: AddRoleDto, @Param() params: ServerParamDto) {
    return await this.roleService.addRole(
      params.serverId,
      body.name,
      body.priority,
    );
  }

  @Patch()
  async updateRoles(@Body() body: UpdateRolesDto) {
    await this.roleService.updateRoles(body.roles);
  }
}
