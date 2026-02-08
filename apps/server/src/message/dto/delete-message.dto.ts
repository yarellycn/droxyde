import { IsString } from 'class-validator';

export class DeleteMessageParamDto {
  @IsString()
  readonly id: string;
}
