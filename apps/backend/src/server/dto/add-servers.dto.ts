import { IsOptional, IsString } from 'class-validator';

export class AddServerRequeteDto {
  @IsString()
  readonly serverName!: string;
  readonly name!: string;

  @IsOptional() // Indique que ce champ n'est pas obligatoire
  @IsString()
  readonly description?: string;
}
