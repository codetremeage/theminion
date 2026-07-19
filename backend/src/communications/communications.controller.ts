import { Controller, Post, Get, Put, Body, Param, UseGuards } from '@nestjs/common';
import { CommunicationsService } from './communications.service';
import { SendMessageDto } from './dto/send-message.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('communications')
@UseGuards(JwtAuthGuard)
export class CommunicationsController {
  constructor(private commService: CommunicationsService) {}

  @Post(':companyId/send')
  sendMessage(
    @Param('companyId') companyId: string,
    @Body() body: { senderId: string; message: SendMessageDto },
  ) {
    return this.commService.sendMessage(companyId, body.senderId, body.message);
  }

  @Get('inbox/:minionId')
  getInbox(@Param('minionId') minionId: string) {
    return this.commService.getInbox(minionId);
  }

  @Get('outbox/:minionId')
  getOutbox(@Param('minionId') minionId: string) {
    return this.commService.getOutbox(minionId);
  }

  @Put('messages/:messageInboxId/read')
  markAsRead(@Param('messageInboxId') messageInboxId: string) {
    return this.commService.markAsRead(messageInboxId);
  }
}
