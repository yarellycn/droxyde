import { IsBoolean, IsString } from 'class-validator';

export class AddChannelParamDto {
  @IsString()
  readonly serverId: string;
}

export class AddChannelBodyDto {
  @IsString()
  readonly name: string;

  @IsBoolean()
  readonly type: boolean;
}
