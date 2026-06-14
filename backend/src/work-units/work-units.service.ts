import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { CreateWorkUnitDto } from './dto/create-work-unit.dto';
import { CreateDeliverableDto } from './dto/create-deliverable.dto';

@Injectable()
export class WorkUnitsService {
  constructor(private prisma: PrismaService) {}

  // WorkUnit operations
  async createWorkUnit(companyId: string, dto: CreateWorkUnitDto) {
    return this.prisma.workUnit.create({
      data: {
        companyId,
        title: dto.title,
        description: dto.description,
        objectiveId: dto.objectiveId,
        assignedMinionId: dto.assignedMinionId,
        status: 'pending',
        priority: dto.priority || 1,
      },
      include: {
        assignedMinion: true,
        objective: true,
        deliverables: true,
      },
    });
  }

  async getWorkUnits(companyId: string) {
    return this.prisma.workUnit.findMany({
      where: { companyId },
      include: {
        assignedMinion: true,
        objective: true,
        deliverables: true,
      },
    });
  }

  async getWorkUnit(id: string) {
    return this.prisma.workUnit.findUnique({
      where: { id },
      include: {
        assignedMinion: true,
        objective: true,
        deliverables: true,
      },
    });
  }

  async updateWorkUnit(id: string, dto: Partial<CreateWorkUnitDto>) {
    return this.prisma.workUnit.update({
      where: { id },
      data: dto,
      include: {
        assignedMinion: true,
        deliverables: true,
      },
    });
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.workUnit.update({
      where: { id },
      data: { status },
    });
  }

  async deleteWorkUnit(id: string) {
    return this.prisma.workUnit.delete({
      where: { id },
    });
  }

  // Deliverable operations
  async createDeliverable(workUnitId: string, dto: CreateDeliverableDto) {
    return this.prisma.deliverable.create({
      data: {
        workUnitId,
        content: dto.content,
        format: dto.format || 'text',
        status: 'pending',
      },
    });
  }

  async getDeliverables(workUnitId: string) {
    return this.prisma.deliverable.findMany({
      where: { workUnitId },
    });
  }

  async updateDeliverable(id: string, dto: Partial<CreateDeliverableDto>) {
    return this.prisma.deliverable.update({
      where: { id },
      data: dto,
    });
  }

  async approveDeliverable(id: string) {
    return this.prisma.deliverable.update({
      where: { id },
      data: { status: 'approved' },
    });
  }

  async rejectDeliverable(id: string) {
    return this.prisma.deliverable.update({
      where: { id },
      data: { status: 'rejected' },
    });
  }
}
