import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { CreateOrgNodeDto } from './dto/create-org-node.dto';
import { CreatePositionDto } from './dto/create-position.dto';

@Injectable()
export class OrganizationsService {
  constructor(private prisma: PrismaService) {}

  // OrgNode operations
  async createOrgNode(companyId: string, dto: CreateOrgNodeDto) {
    return this.prisma.orgNode.create({
      data: {
        companyId,
        name: dto.name,
        type: dto.type,
        parentId: dto.parentId,
      },
      include: {
        children: true,
        positions: true,
        minions: true,
      },
    });
  }

  async getOrgStructure(companyId: string) {
    return this.prisma.orgNode.findMany({
      where: { companyId },
      include: {
        children: {
          include: {
            children: true,
            positions: true,
          },
        },
        positions: true,
        minions: true,
      },
    });
  }

  async getOrgNode(id: string) {
    return this.prisma.orgNode.findUnique({
      where: { id },
      include: {
        children: true,
        parent: true,
        positions: true,
        minions: true,
      },
    });
  }

  async updateOrgNode(id: string, dto: Partial<CreateOrgNodeDto>) {
    return this.prisma.orgNode.update({
      where: { id },
      data: dto,
      include: {
        children: true,
        positions: true,
      },
    });
  }

  async deleteOrgNode(id: string) {
    return this.prisma.orgNode.delete({
      where: { id },
    });
  }

  // Position operations
  async createPosition(companyId: string, nodeId: string, dto: CreatePositionDto) {
    return this.prisma.position.create({
      data: {
        companyId,
        nodeId,
        name: dto.name,
        description: dto.description,
      },
    });
  }

  async getPositions(nodeId: string) {
    return this.prisma.position.findMany({
      where: { nodeId },
      include: { minions: true },
    });
  }

  async updatePosition(id: string, dto: Partial<CreatePositionDto>) {
    return this.prisma.position.update({
      where: { id },
      data: dto,
    });
  }

  async deletePosition(id: string) {
    return this.prisma.position.delete({
      where: { id },
    });
  }
}
