import { IsString } from 'class-validator';

export class SendMessageDto {
  @IsString()
  content: string;

  @IsString()
  recipientId: string;

  @IsString()
  type?: string;

  @IsString()
  subject?: string;
}
