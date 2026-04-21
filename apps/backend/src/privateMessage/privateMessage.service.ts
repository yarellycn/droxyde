import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class PrivateMessageService {
  constructor(private prisma: PrismaService) {}

  // Création d'un message privé
  async addPrivateMessage(
    senderId: string,
    receiverId: string,
    message: string,
    name: string,
  ) {
    return await this.prisma.privateMessage.create({
      data: {
        id: uuidv4(),
        senderId: senderId,
        receiverId: receiverId,
        message: message,
        name: name,
        createdAt: new Date(),
      },
    });
  }

  // Récupération des messages privés
  async getPrivateMessage(senderId: string, receiverId: string) {
    return await this.prisma.privateMessage.findMany({
      where: {
        OR: [
          {
            senderId: senderId,
            receiverId: receiverId,
          },
          {
            senderId: receiverId,
            receiverId: senderId,
          },
        ],
      },
      orderBy: {
        createdAt: 'asc',
      },
      select: {
        senderId: true,
        receiverId: true,
        message: true,
        createdAt: true,
        name: true,
        id: true,
      },
    });
  }

  // Modification d'un message
  async updatePrivateMessage(id: string, newMessage: string) {
    return await this.prisma.privateMessage.update({
      where: { id },
      data: {
        message: newMessage,
      },
    });
  }

  // Supprimer un message d'une conversation privé
  async deletePrivateMessage(messageId: string) {
    return await this.prisma.privateMessage.delete({
      where: { id: messageId },
    });
  }
}
