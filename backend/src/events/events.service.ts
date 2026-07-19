import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { EmitEventDto } from './dto/emit-event.dto';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}

  async emitEvent(companyId: string, dto: EmitEventDto) {
    return this.prisma.systemEvent.create({
      data: {
        companyId,
        eventType: dto.eventType,
        payload: dto.payload || dto.data || '',
      },
    });
  }

  async getEvents(companyId: string, limit: number = 100) {
    return this.prisma.systemEvent.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }

  async getEventsByType(companyId: string, eventType: string) {
    return this.prisma.systemEvent.findMany({
      where: { companyId, eventType },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getEventsSince(companyId: string, since: Date) {
    return this.prisma.systemEvent.findMany({
      where: {
        companyId,
        createdAt: { gte: since },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
