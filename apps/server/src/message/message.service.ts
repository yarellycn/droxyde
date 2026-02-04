import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateMessageRequeteDto } from './dto/update-message.dto';
import { GetMessagesResponseDto } from './dto/get-messages.dto';
import { AddMessageRequeteDto } from './dto/add-message.dto';
import { DeleteMessageRequeteDto } from './dto/delete-message.dto';
import { GetMessageResponseDto } from './dto/get-message.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MessageService {

  constructor(private prisma: PrismaService){}

  // Création d'un message
  async addMessage(addMessageDto: AddMessageRequeteDto) {

    return await this.prisma.message.create({
      data: {
        id: uuidv4(),
        idUser: addMessageDto.idUser,
        idChannel: addMessageDto.idChannel,
        message: addMessageDto.message,
      },
    });
  }

  // Récupérer tous les messages
  async getAllMessages(): Promise<GetMessagesResponseDto[]> {
    const messages = await this.prisma.message.findMany();
    
    return messages.map(message => ({
      id: message.id,
      idUser: message.idUser,
      idChannel: message.idChannel,
      message: message.message,
    }));
  }

  // Récupérer un message avec son id
  async getMessage(id: string): Promise<GetMessageResponseDto | null> {
    const message = await this.prisma.message.findUnique({
      where: {
        id: id,
      },
    });

    if(message == null) return null;

    return {
      idUser: message.idUser,
      idChannel: message.idChannel,
      message: message.message,
    };
  }

  // Mettre à jour les données d'un message
  async updateMessage(id: string, data: Partial<UpdateMessageRequeteDto>) {
    await this.prisma.message.update({
      where: { id },
        data,
    });
  }

  // Supprimer un message
  async deleteMessage(deleteMessageRequeteDto: DeleteMessageRequeteDto) {
    const { id } = deleteMessageRequeteDto;

    await this.prisma.message.delete({
      where: { id },
    });
  }
}
