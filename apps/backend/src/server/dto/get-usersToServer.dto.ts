export class GetUsersToServerResponseDto {
  id: string;
  users: {
    id: string;
    name: string;
    email: string;
  }[];
}
