import { IsString } from 'class-validator';

export class AddChannelRequeteDto {
  @IsString()
  readonly name: string;

  @IsString()
  readonly serverId: string;

  @IsString()
  readonly type: boolean;
}
