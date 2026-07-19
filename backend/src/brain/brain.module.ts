import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { BrainController } from './brain.controller';
import { BrainService } from './brain.service';
import { BrainOperationsService } from './brain.operations.service';

@Module({
  imports: [HttpModule],
  controllers: [BrainController],
  providers: [BrainService, BrainOperationsService],
  exports: [BrainOperationsService],
})
export class BrainModule {}
