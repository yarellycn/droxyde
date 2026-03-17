import { IsString } from 'class-validator';

export class GetMessagesResponseDto {
  id: string;
  userId: string;
  message: string;
  createdAt: Date;
}

export class GetMessagesParamDto {
  @IsString()
  readonly id: string;
}
