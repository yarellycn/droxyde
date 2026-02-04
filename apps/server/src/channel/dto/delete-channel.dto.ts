import { IsString } from 'class-validator';

export class DeleteChannelParamDto {
  @IsString()
  readonly id: string;
}
