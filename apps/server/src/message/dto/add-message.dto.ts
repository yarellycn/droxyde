import { IsString } from 'class-validator';

export class AddMessageRequeteDto {
  @IsString()
  readonly name: string;

  @IsString()
  readonly idUser: string;

  @IsString()
  readonly idChannel: string;

  @IsString()
  readonly message: string;
}
