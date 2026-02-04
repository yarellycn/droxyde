import { IsString } from 'class-validator';

export class AddUserToServerRequeteDto {
  @IsString()
  readonly userId: string;

  @IsString()
  readonly serverId: string;
}
