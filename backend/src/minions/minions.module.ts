import { Module } from '@nestjs/common';
import { MinionsController } from './minions.controller';
import { MinionsService } from './minions.service';

@Module({
  controllers: [MinionsController],
  providers: [MinionsService],
})
export class MinionsModule {}
