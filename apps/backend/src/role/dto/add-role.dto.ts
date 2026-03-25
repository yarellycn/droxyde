import { IsString } from 'class-validator';

export class AssignRoleDto {
  @IsString()
  readonly role: string;
}

export class ParamRoleDto {
  @IsString()
  readonly serverId: string;
  readonly id: string;
}

export class ServerParamDto {
  @IsString()
  readonly serverId: string;
}

export class AddRoleDto {
  @IsString()
  readonly name: string;
  readonly priority: string;
}

export class UpdateRolesDto {
  roles: {
    id: string;
    priority: string;
  }[];
}
