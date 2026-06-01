import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import * as jwt from 'jsonwebtoken';

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private activeUsers = new Map<string, string>(); // socketId -> userId

  handleConnection(client: Socket) {
    // Try to authenticate from handshake auth token
    const token = client.handshake.auth?.token || client.handshake.headers?.authorization?.replace('Bearer ', '');
    if (token) {
      try {
        const payload = jwt.verify(token, process.env.JWT_SECRET || 'caronashare-secret-key') as { sub: string };
        this.activeUsers.set(client.id, payload.sub);
        client.join(`user:${payload.sub}`);
      } catch {
        client.disconnect();
      }
    }
  }

  handleDisconnect(client: Socket) {
    this.activeUsers.delete(client.id);
  }

  @SubscribeMessage('authenticate')
  handleAuthenticate(@ConnectedSocket() client: Socket, @MessageBody() token: string) {
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET || 'caronashare-secret-key') as { sub: string; email: string; role: string };
      this.activeUsers.set(client.id, payload.sub);
      client.join(`user:${payload.sub}`);
      return { event: 'authenticated', data: { userId: payload.sub } };
    } catch {
      return { event: 'auth-error', data: { message: 'Token inválido' } };
    }
  }

  @SubscribeMessage('join-ride')
  handleJoinRide(@ConnectedSocket() client: Socket, @MessageBody() rideId: string) {
    client.join(`ride:${rideId}`);
    return { event: 'joined-ride', data: { rideId } };
  }

  @SubscribeMessage('leave-ride')
  handleLeaveRide(@ConnectedSocket() client: Socket, @MessageBody() rideId: string) {
    client.leave(`ride:${rideId}`);
    return { event: 'left-ride', data: { rideId } };
  }

  @SubscribeMessage('location-update')
  handleLocationUpdate(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { rideId: string; lat: number; lng: number },
  ) {
    const userId = this.activeUsers.get(client.id);
    if (!userId) return;

    // Broadcast location to all users in the ride room
    this.server.to(`ride:${data.rideId}`).emit('driver-location', {
      userId,
      lat: data.lat,
      lng: data.lng,
      timestamp: new Date().toISOString(),
    });
  }

  // Server-side methods for emitting events
  notifyUser(userId: string, event: string, data: any) {
    this.server.to(`user:${userId}`).emit(event, data);
  }

  notifyRide(rideId: string, event: string, data: any) {
    this.server.to(`ride:${rideId}`).emit(event, data);
  }
}
