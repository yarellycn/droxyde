export class GetServerResponseDto {
  id: string;
  name: string;
  createdAt: Date;
  users: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  }[];
}
