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
  async assignRole(
    @Param() params: ParamRoleDto,
    @Body() body: AssignRoleDto,
    @Req() req: Request,
  ) {
    // Récupération du name du user pour le passer dans le role
    const user = await this.userService.getUser((req as any).user.id);

    if (user == null) return;
    return this.roleService.assignRole(
      params.serverId,
      (req as any).user.id,
      user.name,
      body.role,
    );
  }

  @Get('user/:serverId')
  async getUserRoles(@Param() params: ParamRoleDto, @Req() req: Request) {
    return this.roleService.getUserRoles(params.serverId, (req as any).user.id);
  }

  @Get(':serverId')
  async getAllRoles(@Param() params: ParamRoleDto) {
    return this.roleService.getAllRoles(params.serverId);
  }

  @Delete(':serverId')
  async deleteAllRoles(@Param() params: ParamRoleDto, @Req() req: Request) {
    return await this.roleService.deleteAllRoles(
      params.serverId,
      (req as any).user.id,
    );
  }
}
