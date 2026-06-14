import { IsString, IsOptional, IsEnum } from 'class-validator';

export class CreateOrgNodeDto {
  @IsString()
  name: string;

  @IsEnum(['department', 'team', 'division'])
  type: string;

  @IsOptional()
  @IsString()
  parentId?: string;
}
