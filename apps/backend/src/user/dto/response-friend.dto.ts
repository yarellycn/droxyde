import { IsString } from 'class-validator';

export class PostResponseFriendParamDto {
  @IsString()
  readonly accept: boolean;

  @IsString()
  readonly senderId: string;
}
