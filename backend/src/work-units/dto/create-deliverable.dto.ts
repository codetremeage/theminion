import { IsString, IsOptional } from 'class-validator';

export class CreateDeliverableDto {
  @IsString()
  content: string;

  @IsOptional()
  @IsString()
  format?: string;
}
