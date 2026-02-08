import { IsString } from 'class-validator';

export class DeleteServerParamDto {
  @IsString()
  readonly id: string;
}
