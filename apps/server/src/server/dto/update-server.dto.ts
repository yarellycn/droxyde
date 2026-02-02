import { IsOptional, IsString, IsEmail } from 'class-validator';

export class UpdateServerRequeteDto {
  @IsOptional()
  @IsString()
  readonly name: string;

  @IsOptional()
  @IsEmail()
  readonly email: string;

  @IsOptional()
  @IsString()
  readonly avatar: string;
}