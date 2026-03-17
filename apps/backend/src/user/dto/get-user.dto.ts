import { IsString } from 'class-validator';

export class GetUserResponseDto {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export class GetUserParamDto {
  @IsString()
  readonly userId: string;
}
