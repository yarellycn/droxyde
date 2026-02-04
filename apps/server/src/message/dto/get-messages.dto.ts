import { IsString } from "class-validator";

export class GetMessagesResponseDto {
  id: string
  idUser: string;
  message: string;
}

export class GetMessagesParamDto {
  @IsString()
  readonly channelId: string
}