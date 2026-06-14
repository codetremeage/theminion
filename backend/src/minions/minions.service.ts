import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { CreateMinionDto } from './dto/create-minion.dto';
import { CreateCapabilityDto } from './dto/create-capability.dto';
import { AddCapabilityDto } from './dto/add-capability.dto';

@Injectable()
export class MinionsService {
  constructor(private prisma: PrismaService) {}

  // Minion operations
  async createMinion(companyId: string, dto: CreateMinionDto) {
    return this.prisma.minion.create({
      data: {
        companyId,
        name: dto.name,
        positionId: dto.positionId,
        departmentId: dto.departmentId,
      },
      include: {
        capabilities: {
          include: { capability: true },
        },
        position: true,
        department: true,
      },
    });
  }

  async getMinions(companyId: string) {
    return this.prisma.minion.findMany({
      where: { companyId },
      include: {
        capabilities: {
          include: { capability: true },
        },
        position: true,
        department: true,
      },
    });
  }

  async getMinion(id: string) {
    return this.prisma.minion.findUnique({
      where: { id },
      include: {
        capabilities: {
          include: { capability: true },
        },
        position: true,
        department: true,
      },
    });
  }

  async updateMinion(id: string, dto: Partial<CreateMinionDto>) {
    return this.prisma.minion.update({
      where: { id },
      data: dto,
      include: {
        capabilities: {
          include: { capability: true },
        },
      },
    });
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.minion.update({
      where: { id },
      data: { status },
    });
  }

  // Capability operations
  async createCapability(companyId: string, dto: CreateCapabilityDto) {
    return this.prisma.capability.create({
      data: {
        companyId,
        name: dto.name,
        description: dto.description,
        level: dto.level,
      },
    });
  }

  async getCapabilities(companyId: string) {
    return this.prisma.capability.findMany({
      where: { companyId },
    });
  }

  async addCapabilityToMinion(minionId: string, dto: AddCapabilityDto) {
    return this.prisma.minionCapability.create({
      data: {
        minionId,
        capabilityId: dto.capabilityId,
        proficiency: 1,
      },
    });
  }

  async getMinionCapabilities(minionId: string) {
    return this.prisma.minionCapability.findMany({
      where: { minionId },
      include: { capability: true },
    });
  }

  async removeCapability(minionId: string, capabilityId: string) {
    return this.prisma.minionCapability.deleteMany({
      where: {
        minionId,
        capabilityId,
      },
    });
  }
}
