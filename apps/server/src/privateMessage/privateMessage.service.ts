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
        firstUserId: senderId,
        secondUserId: body.receiverId,
        message: body.message,
        name: body.name,
        createdAt: new Date()
      },
      select: {
        firstUserId: true,
        message: true,
        createdAt: true,
        name: true,
      }
    });
  }

  // Récupération des messages privés
  async getPrivateMessage(senderId: string, receiverId: string) {
    return await this.prisma.privateMessage.findMany({
      where: {
        OR: [
          {
            firstUserId: senderId,
            secondUserId: receiverId,
          },
          {
            firstUserId: receiverId,
            secondUserId: senderId,
          },
        ]
      },
      select: {
        firstUserId: true,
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
  async deletePrivateMessage(senderId: string, messageId: string) {
    return await this.prisma.privateMessage.delete({
      where: {
        id: messageId,
        firstUserId: senderId
      }
    })
  }
}
