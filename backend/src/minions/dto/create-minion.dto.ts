import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateMinionDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  positionId?: string;

  @IsOptional()
  @IsString()
  departmentId?: string;
}
