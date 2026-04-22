import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
} from '@nestjs/websockets';
import { Socket, Server } from 'socket.io';
import { TypingService } from './typing';
import { UserTypingDto } from '../dto/typing.dto';

@WebSocketGateway({ namespace: '/chat', cors: { origin: '*' } })
export class ChatGateway {
  @WebSocketServer() wss: Server;
  constructor(private typingService: TypingService) {}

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
    const { roomId, userId, name, flag } = payload;

    const { isNew } = this.typingService.startTyping(
      roomId,
      userId,
      name,
      flag,
      (expiredUser) => {
        this.wss.to(roomId).emit('typing_update', expiredUser);
      },
    );

    if (isNew) {
      this.wss.to(roomId).emit('typing_update', {
        flag,
        data: { userId, name },
      });
    }
  }

  @SubscribeMessage('typing_stop')
  handleTypingStop(client: Socket, payload: UserTypingDto) {
    const { roomId, userId, flag } = payload;

    this.typingService.stopTyping(roomId, userId);

    this.wss.to(roomId).emit('typing_update', {
      flag,
      data: { userId },
    });
  }
}
