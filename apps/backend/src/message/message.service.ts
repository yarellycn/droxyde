import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetMessagesResponseDto } from './dto/get-messages.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MessageService {
  constructor(private prisma: PrismaService) {}

  // Création d'un message
  async addMessage(
    channelId: string,
    userId: string,
    message: string,
    name: string,
  ) {
    return await this.prisma.message.create({
      data: {
        id: uuidv4(),
        userId: userId,
        idChannel: channelId,
        message: message,
        name: name,
      },
      select: {
        id: true,
        userId: true,
        idChannel: true,
        message: true,
        name: true,
        createdAt: true,
      },
    });
  }

  //Modification d'un message
  async updateMessage(id: string, newMessage: string) {
    return await this.prisma.message.update({
      where: { id },
      data: {
        message: newMessage,
      },
    });
  }

  // Récupérer tous les messages d'un channel
  async getAllMessages(id: string): Promise<GetMessagesResponseDto[]> {
    return await this.prisma.message.findMany({
      where: { idChannel: id },
      orderBy: {
        createdAt: 'asc',
      },
      select: {
        id: true,
        userId: true,
        idChannel: true,
        message: true,
        name: true,
        createdAt: true,
      },
    });
  }

  // Supprimer un message
  async deleteMessage(id: string) {
    await this.prisma.message.delete({
      where: { id },
    });
  }
}
