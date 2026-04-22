import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Socket, Server } from 'socket.io';
import { TypingService } from './typing';
import { TypingUser, UserTypingDto } from '../dto/typing.dto';

@WebSocketGateway({ namespace: '/chat', cors: { origin: '*' } })
export class ChatGateway implements OnGatewayDisconnect {
  @WebSocketServer() wss: Server;
  constructor(private typingService: TypingService) {}

  // Map userId → socketId pour tracker les users connecté
  private onlineUsers = new Map<string, string>();

  @SubscribeMessage('user_online')
  handleUserOnline(client: Socket, userId: string) {
    this.onlineUsers.set(userId, client.id);
    this.wss.emit('online_users', Array.from(this.onlineUsers.keys()));
  }

  handleDisconnect(client: Socket) {
    for (const [userId, socketId] of this.onlineUsers.entries()) {
      if (socketId === client.id) {
        this.onlineUsers.delete(userId);
        break;
      }
    }
    this.wss.emit('online_users', Array.from(this.onlineUsers.keys()));
  }

  @SubscribeMessage('userToServer')
  handleKick(client: Socket, message: any) {
    this.wss.to(message.room).emit('serverToUser', message);
  }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(client: Socket, room: string) {
    void client.join(room);
    client.emit('joinedRoom', room);
  }

  @SubscribeMessage('leaveRoom')
  handleLeaveRoom(client: Socket, room: string) {
    void client.leave(room);
    client.emit('leftRoom', room);
  }

  @SubscribeMessage('typing_start')
  handleTypingStart(client: Socket, payload: UserTypingDto) {
    const { roomId, userId, name } = payload;
    this.typingService.addTyping(roomId, userId, name);
  }

  @SubscribeMessage('typing_stop')
  handleTypingStop(client: Socket, payload: UserTypingDto) {
    const { roomId, userId } = payload;
    this.typingService.removeTyping(roomId, userId);
  }

  @SubscribeMessage('typing_load')
  handleTypingLoad(client: Socket, payload: UserTypingDto) {
    const { roomId } = payload;
    const users = this.typingService.getTyping(roomId);
    client.emit('serverToUser', { users });
  }

  @SubscribeMessage('typing_get')
  handleTypingGet(
    client: Socket,
    payload: UserTypingDto,
  ): { ok: boolean; payload: TypingUser[] } {
    const { roomId } = payload;

    const users = this.typingService.getTyping(roomId);

    client.emit('serverToUser', { users });

    return {
      ok: true,
      payload: users,
    };
  }
}
