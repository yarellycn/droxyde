export class GetChannelsResponseDto {
  id: string;
  name: string;
  type: Boolean;
  messages: {
    id: string;
    idUser: string;
    message: string;
  }[];
}