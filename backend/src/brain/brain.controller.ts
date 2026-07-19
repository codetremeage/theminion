import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { BrainService } from './brain.service';
import { BrainOperationsService } from './brain.operations.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('brain')
@UseGuards(JwtAuthGuard)
export class BrainController {
  constructor(
    private readonly brainService: BrainService,
    private readonly brainOperationsService: BrainOperationsService,
  ) {}

  @Post('plan')
  async plan(@Body() data: any) {
    return this.brainService.planGoal(data);
  }

  @Post('assign')
  async assign(@Body() data: any) {
    return this.brainService.assignWorkUnit(data);
  }

  @Post('execute')
  async execute(@Body() data: any) {
    return this.brainService.executeWorkUnit(data);
  }

  @Post('learn')
  async learn(@Body() data: any) {
    return this.brainService.learnFromReview(data);
  }

  @Post('negotiate')
  async negotiate(@Body() data: any) {
    return this.brainService.negotiate(data);
  }

  @Post('operations')
  async operations(@Body() data: any) {
    return this.brainOperationsService.getOperations(data);
  }
}
