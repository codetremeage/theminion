import { IsString, IsOptional } from 'class-validator';

export class CreateMemoryDto {
  @IsString()
  type: string; // experience, success, failure, insight, etc

  @IsString()
  content: string;

  @IsOptional()
  @IsString()
  minionId?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  summary?: string;

  @IsOptional()
  importance?: number;
}
