import { IsString, IsNumber } from 'class-validator';

export class CreateCapabilityDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  level: number; // 1-5 proficiency level
}
