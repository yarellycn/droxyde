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

    @SubscribeMessage('chatToServer')
    handleMessage(client: Socket, message: { sender: string, room: string, message: string }) {
        console.log('📤 Message reçu côté serveur :', message);
        this.wss.to(message.room).emit('chatToClient', message);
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