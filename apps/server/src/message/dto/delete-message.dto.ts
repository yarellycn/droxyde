import { IsString } from 'class-validator';

export class DeleteMessageRequeteDto {
  @IsString()
  readonly id: string;
}
