import { IsString } from "class-validator";

export class GetChannelResponseDto {
  id: string;
  name: string;
  type: Boolean;
  messages: {
    id: string;
    idUser: string;
    message: string;
  }[];
}

export class GetChannelParamDto {
  @IsString()
  readonly id: string;
}
