export class GetServerResponseDto {
  id: string;
  name: string;
  imageUrl?: string | null;
  createdAt: Date;
  users: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  }[];
}
