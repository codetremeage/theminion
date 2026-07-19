import { Controller, Post, Get, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { WorkUnitsService } from './work-units.service';
import { CreateWorkUnitDto } from './dto/create-work-unit.dto';
import { CreateDeliverableDto } from './dto/create-deliverable.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('work-units')
@UseGuards(JwtAuthGuard)
export class WorkUnitsController {
  constructor(private workUnitsService: WorkUnitsService) {}

  // WorkUnit endpoints
  @Post(':companyId')
  createWorkUnit(
    @Param('companyId') companyId: string,
    @Body() dto: CreateWorkUnitDto,
  ) {
    return this.workUnitsService.createWorkUnit(companyId, dto);
  }

  @Get(':companyId/list')
  getWorkUnits(@Param('companyId') companyId: string) {
    return this.workUnitsService.getWorkUnits(companyId);
  }

  @Get(':id')
  getWorkUnit(@Param('id') id: string) {
    return this.workUnitsService.getWorkUnit(id);
  }

  @Put(':id')
  updateWorkUnit(
    @Param('id') id: string,
    @Body() dto: Partial<CreateWorkUnitDto>,
  ) {
    return this.workUnitsService.updateWorkUnit(id, dto);
  }

  @Put(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() body: { status: string },
  ) {
    return this.workUnitsService.updateStatus(id, body.status);
  }

  @Delete(':id')
  deleteWorkUnit(@Param('id') id: string) {
    return this.workUnitsService.deleteWorkUnit(id);
  }

  // Deliverable endpoints
  @Post(':workUnitId/deliverables')
  createDeliverable(
    @Param('workUnitId') workUnitId: string,
    @Body() dto: CreateDeliverableDto,
  ) {
    return this.workUnitsService.createDeliverable(workUnitId, dto);
  }

  @Get(':workUnitId/deliverables')
  getDeliverables(@Param('workUnitId') workUnitId: string) {
    return this.workUnitsService.getDeliverables(workUnitId);
  }

  @Put('deliverables/:id')
  updateDeliverable(
    @Param('id') id: string,
    @Body() dto: Partial<CreateDeliverableDto>,
  ) {
    return this.workUnitsService.updateDeliverable(id, dto);
  }

  @Put('deliverables/:id/approve')
  approveDeliverable(@Param('id') id: string) {
    return this.workUnitsService.approveDeliverable(id);
  }

  @Put('deliverables/:id/reject')
  rejectDeliverable(@Param('id') id: string) {
    return this.workUnitsService.rejectDeliverable(id);
  }
}
