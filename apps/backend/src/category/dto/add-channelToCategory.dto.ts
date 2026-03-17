import { IsString } from 'class-validator';

export class AddChannelToCategoryRequeteDto {
  @IsString()
  readonly idCategory: string;

  @IsString()
  readonly idChannel: string;
}
