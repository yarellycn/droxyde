import { IsOptional, IsString } from 'class-validator';

export class UpdateMessageRequeteDto {
  @IsOptional()
  @IsString()
  readonly message: string;
}
