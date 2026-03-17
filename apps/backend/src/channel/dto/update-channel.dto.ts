import { IsOptional, IsString, IsEmail, IsBoolean } from 'class-validator';

export class UpdateChannelRequeteDto {
  @IsOptional()
  @IsString()
  readonly name: string;

  @IsOptional()
  @IsBoolean()
  readonly type: boolean;
}

export class UpdateChannelparamDto {
  @IsString()
  readonly id: string;
}
