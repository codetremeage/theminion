import { Controller, Post, Get, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { MinionsService } from './minions.service';
import { CreateMinionDto } from './dto/create-minion.dto';
import { CreateCapabilityDto } from './dto/create-capability.dto';
import { AddCapabilityDto } from './dto/add-capability.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('minions')
@UseGuards(JwtAuthGuard)
export class MinionsController {
  constructor(private minionsService: MinionsService) {}

  // Minion endpoints
  @Post(':companyId')
  createMinion(
    @Param('companyId') companyId: string,
    @Body() dto: CreateMinionDto,
  ) {
    return this.minionsService.createMinion(companyId, dto);
  }

  @Get(':companyId/list')
  getMinions(@Param('companyId') companyId: string) {
    return this.minionsService.getMinions(companyId);
  }

  @Get(':id')
  getMinion(@Param('id') id: string) {
    return this.minionsService.getMinion(id);
  }

  @Put(':id')
  updateMinion(
    @Param('id') id: string,
    @Body() dto: Partial<CreateMinionDto>,
  ) {
    return this.minionsService.updateMinion(id, dto);
  }

  @Put(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() body: { status: string },
  ) {
    return this.minionsService.updateStatus(id, body.status);
  }

  // Capability endpoints
  @Post(':companyId/capabilities')
  createCapability(
    @Param('companyId') companyId: string,
    @Body() dto: CreateCapabilityDto,
  ) {
    return this.minionsService.createCapability(companyId, dto);
  }

  @Get(':companyId/capabilities')
  getCapabilities(@Param('companyId') companyId: string) {
    return this.minionsService.getCapabilities(companyId);
  }

  @Post(':minionId/capabilities')
  addCapability(
    @Param('minionId') minionId: string,
    @Body() dto: AddCapabilityDto,
  ) {
    return this.minionsService.addCapabilityToMinion(minionId, dto);
  }

  @Get(':minionId/capabilities/list')
  getMinionCapabilities(@Param('minionId') minionId: string) {
    return this.minionsService.getMinionCapabilities(minionId);
  }

  @Delete(':minionId/capabilities/:capabilityId')
  removeCapability(
    @Param('minionId') minionId: string,
    @Param('capabilityId') capabilityId: string,
  ) {
    return this.minionsService.removeCapability(minionId, capabilityId);
  }
}
