import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEmail, IsOptional, IsDateString } from 'class-validator';

//Définit la STRUCTURE des données qu'on doit envoyer pour créer un user.

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Jean', description: 'Name of the user' })
  readonly username: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ example: 'exemple@gmail.com', description: 'Email of the user' })
  readonly email: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'zlcbcpjgydksnsd158kdhd4d858sd48d5d8', description: 'Encrypted password' })
  readonly passwordHash: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'User profile picture', required: false })
  readonly avatar?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ example: '+33101010101', description: 'User phone number', required: false })
  readonly telephone?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ example: 'offline', description: 'User connection status', required: false })
  readonly status?: string;

  @IsDateString()
  @IsOptional()
  @ApiProperty({ example: '2026-02-02T14:35:22.123Z', description: "User's last login", required: false })
  readonly lastLogin?: string;
}