import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateWorkUnitDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  objectiveId: string;

  @IsOptional()
  @IsString()
  assignedMinionId?: string;

  @IsOptional()
  @IsNumber()
  priority?: number;
}
