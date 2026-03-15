import { IsString } from 'class-validator';

export class DeleteUserRequeteDto {
  @IsString()
  readonly id: string;
}
