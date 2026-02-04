import { IsString } from 'class-validator';

export class RemoveUserFromServerRequeteDto {
  @IsString()
  readonly serverId: string;
}