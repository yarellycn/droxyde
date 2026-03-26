import { IsString } from 'class-validator';

export class BanUserDTO {
  @IsString()
  readonly userId: string;
  readonly serverId: string;
  readonly expireAt: Date;
}
