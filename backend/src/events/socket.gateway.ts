import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { WebSocketServer } from '@nestjs/websockets';

@Injectable()
export class SocketGateway implements OnModuleInit, OnModuleDestroy {
  @WebSocketServer()
  server: Server;

  private rooms: Map<string, Set<string>> = new Map();

  onModuleInit() {
    console.log('✅ WebSocket Gateway initialized');
  }

  onModuleDestroy() {
    console.log('❌ WebSocket Gateway destroyed');
  }

  // Join company room
  joinCompany(socket: Socket, companyId: string) {
    socket.join(`company-${companyId}`);
    if (!this.rooms.has(companyId)) {
      this.rooms.set(companyId, new Set());
    }
    this.rooms.get(companyId)?.add(socket.id);
    console.log(`User ${socket.id} joined company ${companyId}`);
  }

  // Leave company room
  leaveCompany(socket: Socket, companyId: string) {
    socket.leave(`company-${companyId}`);
    this.rooms.get(companyId)?.delete(socket.id);
  }

  // Broadcast event to company
  broadcastToCompany(companyId: string, eventType: string, data: any) {
    this.server.to(`company-${companyId}`).emit(eventType, {
      timestamp: new Date(),
      data,
    });
  }

  // Emit work unit update
  workUnitUpdated(companyId: string, workUnit: any) {
    this.broadcastToCompany(companyId, 'WORK_UNIT_UPDATED', workUnit);
  }

  // Emit minion status change
  minionStatusChanged(companyId: string, minion: any) {
    this.broadcastToCompany(companyId, 'MINION_STATUS_CHANGED', minion);
  }

  // Emit message sent
  messageSent(companyId: string, message: any) {
    this.broadcastToCompany(companyId, 'MESSAGE_SENT', message);
  }

  // Emit memory created
  memoryCreated(companyId: string, memory: any) {
    this.broadcastToCompany(companyId, 'MEMORY_CREATED', memory);
  }

  // Emit system event
  systemEvent(companyId: string, event: any) {
    this.broadcastToCompany(companyId, 'SYSTEM_EVENT', event);
  }
}
