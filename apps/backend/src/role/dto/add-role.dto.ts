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
