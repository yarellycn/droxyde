import { IsString } from 'class-validator';

export class AddMessageBodyDto {
  @IsString()
  readonly message: string;
}


export class AddMessageParamDto {
  @IsString()
  readonly id: string;
}
