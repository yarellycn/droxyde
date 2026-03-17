import { IsString } from 'class-validator';

export class DeleteNotifyDTO {
  @IsString()
  readonly id: string;
}
