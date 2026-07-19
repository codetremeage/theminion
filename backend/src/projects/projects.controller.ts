import { Controller, Post, Get, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { CreateObjectiveDto } from './dto/create-objective.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  // Project endpoints
  @Post(':companyId')
  createProject(
    @Param('companyId') companyId: string,
    @Body() dto: CreateProjectDto,
  ) {
    return this.projectsService.createProject(companyId, dto);
  }

  @Get(':companyId/list')
  getProjects(@Param('companyId') companyId: string) {
    return this.projectsService.getProjects(companyId);
  }

  @Get(':id')
  getProject(@Param('id') id: string) {
    return this.projectsService.getProject(id);
  }

  @Put(':id')
  updateProject(
    @Param('id') id: string,
    @Body() dto: Partial<CreateProjectDto>,
  ) {
    return this.projectsService.updateProject(id, dto);
  }

  @Delete(':id')
  deleteProject(@Param('id') id: string) {
    return this.projectsService.deleteProject(id);
  }

  // Objective endpoints
  @Post(':projectId/objectives')
  createObjective(
    @Param('projectId') projectId: string,
    @Body() dto: CreateObjectiveDto,
  ) {
    return this.projectsService.createObjective(projectId, dto);
  }

  @Get(':projectId/objectives')
  getObjectives(@Param('projectId') projectId: string) {
    return this.projectsService.getObjectives(projectId);
  }

  @Put('objectives/:id')
  updateObjective(
    @Param('id') id: string,
    @Body() dto: Partial<CreateObjectiveDto>,
  ) {
    return this.projectsService.updateObjective(id, dto);
  }

  @Delete('objectives/:id')
  deleteObjective(@Param('id') id: string) {
    return this.projectsService.deleteObjective(id);
  }
}
