import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'john_doe', description: 'Username' })
  username: string;

  @ApiProperty({ example: 'john@example.com', description: 'Email address' })
  email: string;

  @ApiProperty({ example: 'SecurePass123', description: 'Password' })
  password: string;

  @ApiProperty({ example: 'https://example.com/avatar.png', required: false })
  avatar?: string;

  @ApiProperty({ example: '+33612345678', description: 'Phone number', required: false })
  telephone?: string;  
}