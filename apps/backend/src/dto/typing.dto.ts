import { IsString } from 'class-validator';

export class UserTypingDto {
  @IsString()
  roomId: string;
  userId: string;
  name: string;
  flag: string;
}

export class TypingUser {
  userId: string;
  name: string;
}
