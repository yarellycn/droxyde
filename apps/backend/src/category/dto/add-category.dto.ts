import { IsString } from 'class-validator';

export class AddCategoryRequeteDto {
  @IsString()
  readonly name: string;

  @IsString()
  readonly serverId: string;
}
