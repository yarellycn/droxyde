export class GetServerResponseDto {
  name: string;
  createdAt: Date;
  users: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  }[];
}