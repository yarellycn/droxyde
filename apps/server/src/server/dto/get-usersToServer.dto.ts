export class GetUsersToServerResponseDto {
  users: {
    id: string;
    name: string;
    email: string;
  }[];
}