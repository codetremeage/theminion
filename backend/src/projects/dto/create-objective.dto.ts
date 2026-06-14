import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateObjectiveDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  priority?: number;
}
