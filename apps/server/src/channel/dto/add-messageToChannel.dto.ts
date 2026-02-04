import { IsString } from 'class-validator';

export class AddMessageToChannelRequeteDto {
  @IsString()
  readonly idUser: string;

  @IsString()
  readonly idChannel: string;

  @IsString()
  readonly message: string;
}
