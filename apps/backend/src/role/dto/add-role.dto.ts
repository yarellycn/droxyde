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
  serverId: string;
}

export class AddRoleDto {
  @IsString()
  name: string;
}
