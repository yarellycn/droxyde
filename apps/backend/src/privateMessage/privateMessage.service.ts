import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { v4 as uuidv4 } from 'uuid';
import { AddPrivateMessageDTO } from './dto/add-privateMessage.dto';
import { UpdatePrivateMessageRequeteDto } from './dto/update-privateMessage.dto';

@Injectable()
export class PrivateMessageService {

  constructor(private prisma: PrismaService) { }

  // Création d'un message privé
  async addPrivateMessage(senderId: string, body: AddPrivateMessageDTO) {
    return await this.prisma.privateMessage.create({
      data: {
        id: uuidv4(),
        senderId: senderId,
        receiverId: body.receiverId,
        message: body.message,
        name: body.name,
        createdAt: new Date()
      },
      select: {
        senderId: true,
        message: true,
        createdAt: true,
        name: true,
        id: true
      }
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
        ]
      },
      select: {
        senderId: true,
        receiverId: true,
        message: true,
        createdAt: true,
        name: true,
        id: true,
      }
    })
  }

  // Mettre à jour un message
  async updatePrivateMessage(id: string, newMessage: string) {
    return await this.prisma.privateMessage.update({
      where: { id },
      data: {
        message: newMessage
      },
    });
  }

  // Supprimer un message d'une conversation privé
  async deletePrivateMessage(messageId: string) {
    return await this.prisma.privateMessage.delete({
      where: { id: messageId }
    })
  }
}
