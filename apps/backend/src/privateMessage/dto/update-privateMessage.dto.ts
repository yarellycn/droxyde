import { IsString } from 'class-validator';

export class UpdatePrivateMessageRequeteDto {
  @IsString()
  readonly message: string;
}

export class UpdatePrivateMessageParamDto {
  @IsString()
  readonly id: string;
}
