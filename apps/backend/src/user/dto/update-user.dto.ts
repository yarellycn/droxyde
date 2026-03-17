import { IsOptional, IsString, IsEmail, IsDate } from 'class-validator';

export class UpdateUsersRequeteDto {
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
