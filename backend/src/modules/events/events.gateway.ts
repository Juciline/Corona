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
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.activeUsers.delete(client.id);
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('authenticate')
  handleAuthenticate(@ConnectedSocket() client: Socket, @MessageBody() userId: string) {
    this.activeUsers.set(client.id, userId);
    client.join(`user:${userId}`);
    return { event: 'authenticated', data: { userId } };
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
