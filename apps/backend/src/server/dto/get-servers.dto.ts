export class GetServersResponseDto {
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

export class GetAllServersResponseDto {
  id: string;
  name: string;
  createdAt: Date;
}

export class GetUsersFromServer {
  readonly serverId: string;
}
