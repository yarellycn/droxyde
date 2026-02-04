import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateChannelRequeteDto } from './dto/update-channel.dto';
import { GetChannelsResponseDto } from './dto/get-channels.dto';
import { AddChannelRequeteDto } from './dto/add-channel.dto';
import { DeleteChannelRequeteDto } from './dto/delete-channel.dto';
import { AddMessageToChannelRequeteDto } from './dto/add-messageToChannel.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ChannelService {

  constructor(private prisma: PrismaService){}

  // Création d'un channel
  async addChannel(addChannelDto: AddChannelRequeteDto) {
    const { name, type, serverId } = addChannelDto;

    return await this.prisma.channel.create({
      data: {
        id: uuidv4(),
        idServer: serverId,
        name: name,
        type: type
      },
    });
  }

  // Ajouter un message à un channel
  async addMessageToChannel(addMessageToChannelRequeteDto: AddMessageToChannelRequeteDto) {
    return await this.prisma.channel.update({
      where: { id: addMessageToChannelRequeteDto.idChannel },
      data: {
        messages: {
          create: {
            message: addMessageToChannelRequeteDto.message,
            idUser: addMessageToChannelRequeteDto.idUser,
          },
        },
      },
    });
  }

  // Récupérer tout les channels
  async getAllChannels(): Promise<GetChannelsResponseDto[]> {
    return await this.prisma.channel.findMany({
      select: {
        id: true,
        name: true,
        type: true,
        messages: {
          select: {
            id: true,
            idUser: true,
            message: true
          },
        },
      },
    });
  }

  // Récupérer un channel avec son id
  async getChannel(id: string): Promise<GetChannelsResponseDto | null> {
    const channel = await this.prisma.channel.findUnique({
      where: {
        id: id,
      },
      select: {
        id: true,
        name: true,
        type: true,
        messages: {
          select: {
            id: true,
            idUser: true,
            message: true
          },
        },
      },
    });

    if(channel == null) return null;

    return channel;
  }

  // Mettre à jour les données d'un channel
  async updateChannel(id: string, data: Partial<UpdateChannelRequeteDto>) {
    await this.prisma.channel.update({
      where: { id },
        data,
    });
  }

  // Supprimer un channel
  async deleteChannel(deleteChannelRequeteDto: DeleteChannelRequeteDto) {
    const { id } = deleteChannelRequeteDto;

    await this.prisma.channel.delete({
      where: { id },
    });
  }
}
