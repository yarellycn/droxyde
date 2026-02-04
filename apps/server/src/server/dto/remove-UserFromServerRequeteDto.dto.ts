import { IsString } from 'class-validator';

export class RemoveUserFromServerRequeteDto {
  @IsString()
  readonly userId: string;

  @IsString()
  readonly serverId: string;
}