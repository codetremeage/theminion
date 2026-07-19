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
        minionId: dto.minionId || '',
        type: dto.type,
        title: dto.title || 'Memory',
        summary: dto.summary || dto.content.slice(0, 120),
        content: dto.content,
        importance: dto.importance || 0.5,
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
          { title: { contains: query, mode: 'insensitive' } },
          { summary: { contains: query, mode: 'insensitive' } },
          { content: { contains: query, mode: 'insensitive' } },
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
