import { IsString } from 'class-validator';

export class PostFriendDto {
  friends: {
    accept: boolean;
    users: {
      id: string;
      name: string;
    };
  }[];
}

export class PostFriendParamDto {
  @IsString()
  readonly identifier: string;
}
