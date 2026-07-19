import { IsString, IsNumber } from 'class-validator';

export class CreateReviewDto {
  @IsNumber()
  score: number; // 0-1

  @IsString()
  feedback: string;

  @IsString()
  status: string; // approved, rejected, needs-revision

  @IsString()
  minionId?: string;
}
