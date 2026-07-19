import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class CommunicationsService {
  constructor(private prisma: PrismaService) {}

  async sendMessage(companyId: string, senderId: string, dto: SendMessageDto) {
    return this.prisma.message.create({
      data: {
        companyId,
        senderId,
        recipientId: dto.recipientId,
        type: dto.type || 'question',
        subject: dto.subject || 'Message',
        content: dto.content,
        status: 'unread',
      },
    });
  }

  async getInbox(minionId: string) {
    return this.prisma.message.findMany({
      where: { recipientId: minionId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getOutbox(minionId: string) {
    return this.prisma.message.findMany({
      where: { senderId: minionId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async markAsRead(messageId: string) {
    return this.prisma.message.update({
      where: { id: messageId },
      data: { status: 'read' },
    });
  }
}
