import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma.service';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class CommunicationsService {
  constructor(private prisma: PrismaService) {}

  async sendMessage(companyId: string, senderId: string, dto: SendMessageDto) {
    const message = await this.prisma.message.create({
      data: {
        companyId,
        senderId,
        content: dto.content,
      },
    });

    await this.prisma.messageOutbox.create({
      data: {
        messageId: message.id,
        senderId,
      },
    });

    await this.prisma.messageInbox.create({
      data: {
        messageId: message.id,
        recipientId: dto.recipientId,
      },
    });

    return message;
  }

  async getInbox(minionId: string) {
    return this.prisma.messageInbox.findMany({
      where: { recipientId: minionId },
      include: { message: true },
    });
  }

  async getOutbox(minionId: string) {
    return this.prisma.messageOutbox.findMany({
      where: { senderId: minionId },
      include: { message: true },
    });
  }

  async markAsRead(messageInboxId: string) {
    return this.prisma.messageInbox.update({
      where: { id: messageInboxId },
      data: { readAt: new Date() },
    });
  }
}
