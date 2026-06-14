import { Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { SocketGateway } from './socket.gateway';

@Module({
  controllers: [EventsController],
  providers: [EventsService, SocketGateway],
  exports: [SocketGateway],
})
export class EventsModule {}
