import { IsString } from 'class-validator';

export class AddServerRequeteDto {
  @IsString()
  readonly name: string;

  @IsString()
  readonly userId: string;
}
