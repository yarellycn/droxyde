import { IsString } from 'class-validator';

export class AddMessageBodyDto {
  @IsString()
  readonly message: string;
  readonly name: string;
}

export class AddMessageParamDto {
  @IsString()
  readonly channelId: string;
}
