import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { CreateObjectiveDto } from './dto/create-objective.dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  // Project operations
  async createProject(companyId: string, dto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        companyId,
        title: dto.title,
        description: dto.description,
        status: dto.status || 'active',
        priority: dto.priority || 'normal',
      },
      include: {
        objectives: true,
        workUnits: true,
      },
    });
  }

  async getProjects(companyId: string) {
    return this.prisma.project.findMany({
      where: { companyId },
      include: {
        objectives: true,
        workUnits: true,
      },
    });
  }

  async getProject(id: string) {
    return this.prisma.project.findUnique({
      where: { id },
      include: {
        objectives: true,
        workUnits: true,
      },
    });
  }

  async updateProject(id: string, dto: Partial<CreateProjectDto>) {
    return this.prisma.project.update({
      where: { id },
      data: dto,
    });
  }

  async deleteProject(id: string) {
    return this.prisma.project.delete({
      where: { id },
    });
  }

  // Objective operations
  async createObjective(projectId: string, dto: CreateObjectiveDto) {
    return this.prisma.objective.create({
      data: {
        projectId,
        title: dto.title,
        description: dto.description,
        priority: dto.priority || 'normal',
      },
    });
  }

  async getObjectives(projectId: string) {
    return this.prisma.objective.findMany({
      where: { projectId },
      include: {
        workUnits: true,
      },
    });
  }

  async updateObjective(id: string, dto: Partial<CreateObjectiveDto>) {
    return this.prisma.objective.update({
      where: { id },
      data: dto,
    });
  }

  async deleteObjective(id: string) {
    return this.prisma.objective.delete({
      where: { id },
    });
  }
}
