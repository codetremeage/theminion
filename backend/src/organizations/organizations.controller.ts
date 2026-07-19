import { Controller, Post, Get, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { OrganizationsService } from './organizations.service';
import { CreateOrgNodeDto } from './dto/create-org-node.dto';
import { CreatePositionDto } from './dto/create-position.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('organizations')
@UseGuards(JwtAuthGuard)
export class OrganizationsController {
  constructor(private organizationsService: OrganizationsService) {}

  // OrgNode endpoints
  @Post(':companyId/nodes')
  createOrgNode(
    @Param('companyId') companyId: string,
    @Body() dto: CreateOrgNodeDto,
  ) {
    return this.organizationsService.createOrgNode(companyId, dto);
  }

  @Get(':companyId/structure')
  getOrgStructure(@Param('companyId') companyId: string) {
    return this.organizationsService.getOrgStructure(companyId);
  }

  @Get('nodes/:id')
  getOrgNode(@Param('id') id: string) {
    return this.organizationsService.getOrgNode(id);
  }

  @Put('nodes/:id')
  updateOrgNode(
    @Param('id') id: string,
    @Body() dto: Partial<CreateOrgNodeDto>,
  ) {
    return this.organizationsService.updateOrgNode(id, dto);
  }

  @Delete('nodes/:id')
  deleteOrgNode(@Param('id') id: string) {
    return this.organizationsService.deleteOrgNode(id);
  }

  // Position endpoints
  @Post('nodes/:nodeId/positions')
  createPosition(
    @Param('nodeId') nodeId: string,
    @Body() dto: CreatePositionDto & { companyId: string },
  ) {
    return this.organizationsService.createPosition(
      dto.companyId,
      nodeId,
      dto,
    );
  }

  @Get('nodes/:nodeId/positions')
  getPositions(@Param('nodeId') nodeId: string) {
    return this.organizationsService.getPositions(nodeId);
  }

  @Put('positions/:id')
  updatePosition(
    @Param('id') id: string,
    @Body() dto: Partial<CreatePositionDto>,
  ) {
    return this.organizationsService.updatePosition(id, dto);
  }

  @Delete('positions/:id')
  deletePosition(@Param('id') id: string) {
    return this.organizationsService.deletePosition(id);
  }
}
