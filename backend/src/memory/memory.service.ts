import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { CreateMemoryDto } from './dto/create-memory.dto';

@Injectable()
export class MemoryService {
  constructor(private prisma: PrismaService) {}

  async createMemory(companyId: string, dto: CreateMemoryDto) {
    return this.prisma.memory.create({
      data: {
        companyId,
        type: dto.type,
        content: dto.content,
        tags: dto.tags || '',
      },
    });
  }

  async getMemories(companyId: string) {
    return this.prisma.memory.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async searchMemories(companyId: string, query: string) {
    return this.prisma.memory.findMany({
      where: {
        companyId,
        OR: [
          { content: { contains: query, mode: 'insensitive' } },
          { tags: { contains: query, mode: 'insensitive' } },
        ],
      },
    });
  }

  async getMemoryById(id: string) {
    return this.prisma.memory.findUnique({
      where: { id },
    });
  }

  async deleteMemory(id: string) {
    return this.prisma.memory.delete({
      where: { id },
    });
  }
}
