import { IsString } from 'class-validator';

export class AddUserToServerRequeteDto {

  @IsString()
  readonly serverId: string;
}
