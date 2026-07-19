import { Controller, Post, Get, Body, Param, Query, UseGuards } from '@nestjs/common';
import { EventsService } from './events.service';
import { EmitEventDto } from './dto/emit-event.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('events')
@UseGuards(JwtAuthGuard)
export class EventsController {
  constructor(private eventsService: EventsService) {}

  @Post(':companyId')
  emitEvent(
    @Param('companyId') companyId: string,
    @Body() dto: EmitEventDto,
  ) {
    return this.eventsService.emitEvent(companyId, dto);
  }

  @Get(':companyId/list')
  getEvents(
    @Param('companyId') companyId: string,
    @Query('limit') limit?: string,
  ) {
    return this.eventsService.getEvents(companyId, limit ? parseInt(limit) : 100);
  }

  @Get(':companyId/type/:eventType')
  getEventsByType(
    @Param('companyId') companyId: string,
    @Param('eventType') eventType: string,
  ) {
    return this.eventsService.getEventsByType(companyId, eventType);
  }

  @Get(':companyId/since')
  getEventsSince(
    @Param('companyId') companyId: string,
    @Query('timestamp') timestamp: string,
  ) {
    return this.eventsService.getEventsSince(companyId, new Date(timestamp));
  }
}
