import { IsString } from 'class-validator';

export class DeleteCategoryRequeteDto {
  @IsString()
  readonly id: string;
}
