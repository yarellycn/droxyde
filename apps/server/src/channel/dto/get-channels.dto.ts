export class GetChannelsResponseDto {
  name: string;
  type: Boolean;
  messages: {
    id: string;
    idUser: string;
    message: string;
  }[];
}