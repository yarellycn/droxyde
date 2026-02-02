import { IsString } from 'class-validator';

export class DeleteServerRequeteDto {
  @IsString()
  readonly id: string;
}
