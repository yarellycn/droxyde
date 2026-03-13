import { WebSocketGateway, WebSocketServer, SubscribeMessage, OnGatewayInit } from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Socket, Server } from 'socket.io';

@WebSocketGateway({ namespace: '/chat', cors: { origin: '*' },
})
export class ChatGateway implements OnGatewayInit {
    @WebSocketServer() wss: Server;

    private logger: Logger = new Logger('ChatGateway');

    afterInit(server: any) {
        this.logger.log('Initialized');
    }

    @SubscribeMessage('userToServer')
    handleKick(client: Socket, message: any) {
        console.log(message);
        this.wss.to(message.room).emit('serverToUser', message);
    }

    @SubscribeMessage('joinRoom')
    handleJoinRoom(client: Socket, room: string ) {
        client.join(room);
        client.emit('joinedRoom', room);
    }

    @SubscribeMessage('leaveRoom')
    handleLeaveRoom(client: Socket, room: string ) {
        client.leave(room);
        client.emit('leftRoom', room);
    }
}