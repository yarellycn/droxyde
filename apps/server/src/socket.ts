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

    @SubscribeMessage('kickToUser')
    handleKick(client: Socket, message: any) {
        this.wss.to(message.room).emit('kickToClient', message);
    }

    @SubscribeMessage('chatToServer')
    handleMessage(client: Socket, message: any) {
        this.wss.to(message.room).emit('chatToClient', message);
    }

    @SubscribeMessage('chatToNotifyServer')
    handleNotify(client: Socket, message: any) {
        this.wss.to(message.room).emit('chatToNotifyClient', message, message.data);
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