import { IsString } from 'class-validator';

export class DeleteUserRequeteDto {
  @IsString()
  readonly id: string;
}

export class RoleRequestDTO {
  @IsString()
  readonly roleId: string;
  readonly userId: string;
}
