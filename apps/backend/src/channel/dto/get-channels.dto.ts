import { IsString } from 'class-validator';

export class GetChannelsResponseDto {
  id: string;
  name: string;
  type: Boolean;
  messages: {
    id: string;
    userId: string;
    message: string;
  }[];
}

export class GetChannelsParamDto {
  @IsString()
  readonly serverId: string;
}

export class PostChannelsResponseDto {
  id: string;
  name: string;
  type: Boolean;
}
