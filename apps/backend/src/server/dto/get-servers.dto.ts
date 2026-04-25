import { IsString } from 'class-validator';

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
  readonly roleId: string;
  readonly name: string;
  readonly priority: number;
}

export class GetUsersFromRole {
  readonly userId: string;
  readonly roleId: string;
}

export class UpdateRole {
  @IsString()
  readonly priority: number;
}
