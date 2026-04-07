import { IsOptional, IsString } from 'class-validator';

export class UpdateMessageRequeteDto {
  @IsOptional()
  @IsString()
  readonly message: string;
}

export class UpdateMessageParamDto {
  @IsString()
  readonly id: string;
}