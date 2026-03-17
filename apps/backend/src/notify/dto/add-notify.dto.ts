import { IsString } from 'class-validator';

export class AddNotifyBodyDTO {
  @IsString()
  readonly type: string;

  @IsString()
  readonly id: string;
}
