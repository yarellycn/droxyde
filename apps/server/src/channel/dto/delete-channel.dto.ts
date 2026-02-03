import { IsString } from 'class-validator';

export class DeleteChannelRequeteDto {
  @IsString()
  readonly id: string;
}
