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
        assignedTo: dto.assignedMinionId,
        status: 'pending',
        priority: dto.priority || 'normal',
      },
      include: {
        assignee: true,
        objective: true,
        deliverable: true,
      },
    });
  }

  async getWorkUnits(companyId: string) {
    return this.prisma.workUnit.findMany({
      where: { companyId },
      include: {
        assignee: true,
        objective: true,
        deliverable: true,
      },
    });
  }

  async getWorkUnit(id: string) {
    return this.prisma.workUnit.findUnique({
      where: { id },
      include: {
        assignee: true,
        objective: true,
        deliverable: true,
      },
    });
  }

  async updateWorkUnit(id: string, dto: Partial<CreateWorkUnitDto>) {
    return this.prisma.workUnit.update({
      where: { id },
      data: {
        ...dto,
        ...(dto.assignedMinionId !== undefined ? { assignedTo: dto.assignedMinionId } : {}),
        ...(dto.priority !== undefined ? { priority: dto.priority } : {}),
      },
      include: {
        assignee: true,
        deliverable: true,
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
        type: dto.format || 'document',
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
      data: {
        ...(dto.content !== undefined ? { content: dto.content } : {}),
        ...(dto.format !== undefined ? { type: dto.format } : {}),
      },
    });
  }

  async approveDeliverable(id: string) {
    return this.prisma.deliverable.update({
      where: { id },
      data: { type: 'document' },
    });
  }

  async rejectDeliverable(id: string) {
    return this.prisma.deliverable.update({
      where: { id },
      data: { type: 'document' },
    });
  }
}
