import { IsOptional, IsString } from 'class-validator';

export class UpdateServerRequeteDto {
  @IsOptional()
  @IsString()
  readonly name: string;

  @IsOptional()
  @IsString()
  readonly imageUrl: string;

  @IsOptional()
  @IsString()
  readonly description: string;
}

export class UpdateServerParamDto {
  @IsString()
  readonly id: string;
}
