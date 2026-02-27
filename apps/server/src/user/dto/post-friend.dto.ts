import { IsString } from "class-validator";

export class PostFriendDto {
  friends: {
    accept: Boolean;
    users: {
      id: string;
      name: string;
    }
  }[]
}

export class PostFriendParamDto {
  @IsString()
  readonly identifier: string;
}
