import { IsString } from 'class-validator';

export class AddCapabilityDto {
  @IsString()
  capabilityId: string;
}
