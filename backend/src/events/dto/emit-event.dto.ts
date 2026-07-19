import { IsString, IsOptional } from 'class-validator';

export class EmitEventDto {
  @IsString()
  eventType: string;

  @IsOptional()
  @IsString()
  payload?: string;

  @IsOptional()
  @IsString()
  data?: string;
}
