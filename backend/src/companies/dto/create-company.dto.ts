import { IsString, IsOptional } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  name: string;

  @IsString()
  industry: string;

  @IsString()
  ownerId: string;

  @IsOptional()
  @IsString()
  description?: string;
}
