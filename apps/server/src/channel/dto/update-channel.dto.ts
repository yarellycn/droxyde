import { IsOptional, IsString, IsEmail } from 'class-validator';

export class UpdateChannelRequeteDto {
  @IsOptional()
  @IsString()
  readonly name: string;

  @IsOptional()
  @IsString()
  readonly avatar: string;

  @IsOptional()
  @IsString()
  readonly type: boolean;
}