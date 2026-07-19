import { Injectable, OnModuleInit, OnModuleDestroy, UnauthorizedException } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { WebSocketServer, WebSocketGateway, SubscribeMessage, ConnectedSocket, MessageBody } from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../common/prisma.service';

interface AuthenticatedSocket extends Socket {
  user?: { id: string; email: string; name: string; companyId: string };
}

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
  namespace: '/',
})
@Injectable()
export class SocketGateway implements OnModuleInit, OnModuleDestroy {
  @WebSocketServer()
  server: Server;

  private rooms: Map<string, Set<string>> = new Map();
  private userSockets: Map<string, string> = new Map(); // userId -> socketId

  constructor(
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  onModuleInit() {
    console.log('✅ WebSocket Gateway initialized');
  }

  onModuleDestroy() {
    console.log('❌ WebSocket Gateway destroyed');
  }

  // Handle connection with JWT authentication
  async handleConnection(client: AuthenticatedSocket) {
    try {
      const token = this.extractTokenFromClient(client);
      if (!token) {
        throw new UnauthorizedException('Authentication token required');
      }

      const payload = this.jwtService.verify(token);
      const user = await this.validateUser(payload.sub);

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Attach user to socket
      client.user = {
        id: user.id,
        email: user.email,
        name: user.name,
        companyId: user.companyId ?? '',
      };

      // Track user socket
      this.userSockets.set(user.id, client.id);

      console.log(`✅ User ${user.email} (${user.id}) connected via WebSocket`);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.log(`❌ WebSocket authentication failed: ${errorMessage}`);
      client.disconnect();
    }
  }

  handleDisconnect(client: AuthenticatedSocket) {
    if (client.user) {
      this.userSockets.delete(client.user.id);
      console.log(`👋 User ${client.user.email} disconnected`);
    }
  }

  private extractTokenFromClient(client: Socket): string | null {
    // Try to get token from auth header
    const authHeader = client.handshake.auth?.token || client.handshake.headers?.authorization;
    if (authHeader) {
      const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
      return token;
    }
    // Try query parameter
    return client.handshake.query?.token as string || null;
  }

  private async validateUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true },
    });

    if (!user) return null;

    // Get the user's company membership
    const membership = await this.prisma.companyMember.findFirst({
      where: { userId: user.id },
      select: { companyId: true },
    });

    return {
      ...user,
      companyId: membership?.companyId ?? '',
    };
  }

  // Join company room (authenticated)
  @SubscribeMessage('joinCompany')
  joinCompany(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() companyId: string,
  ) {
    if (!client.user || client.user.companyId !== companyId) {
      throw new UnauthorizedException('Not authorized for this company');
    }
    client.join(`company-${companyId}`);
    if (!this.rooms.has(companyId)) {
      this.rooms.set(companyId, new Set());
    }
    this.rooms.get(companyId)?.add(client.id);
    console.log(`User ${client.user.email} joined company ${companyId}`);
    return { success: true };
  }

  // Leave company room
  @SubscribeMessage('leaveCompany')
  leaveCompany(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() companyId: string,
  ) {
    client.leave(`company-${companyId}`);
    this.rooms.get(companyId)?.delete(client.id);
    return { success: true };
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

  // Get connected users for a company
  getConnectedUsers(companyId: string): string[] {
    return Array.from(this.rooms.get(companyId) || []);
  }

  // Send direct message to user
  sendToUser(userId: string, eventType: string, data: any) {
    const socketId = this.userSockets.get(userId);
    if (socketId) {
      this.server.to(socketId).emit(eventType, { timestamp: new Date(), data });
    }
  }
}
