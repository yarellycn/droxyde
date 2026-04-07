import { IsString } from 'class-validator';

export class UserTypingDto {
  @IsString()
  roomId: string;

  @IsString()
  userId: string;

  @IsString()
  name: string;
}

export class TypingUser {
  userId: string;
  name: string;
}
