import { IsString } from 'class-validator';

export class GetUserIdentifierDto {
  @IsString()
  readonly identifier: string;
}

export class GetUserParamDto {
  @IsString()
  readonly userId: string;
}
