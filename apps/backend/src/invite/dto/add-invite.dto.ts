import { IsString } from 'class-validator';

export class AddInviteBodyDto {
  @IsString()
  readonly link: string;

  @IsString()
  readonly token: string;
}
