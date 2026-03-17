import { IsOptional, IsString } from 'class-validator';

export class UpdateCategoryRequeteDto {
  @IsOptional()
  @IsString()
  readonly name: string;

  @IsOptional()
  @IsString()
  readonly type: boolean;
}
