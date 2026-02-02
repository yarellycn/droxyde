import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetServerResponseDto } from './dto/get-server.dto';
import { UpdateServerRequeteDto } from './dto/update-server.dto';
import { v4 as uuidv4 } from 'uuid';
import { GetServersResponseDto } from './dto/get-servers.dto';
import { AddServerRequeteDto } from './dto/add-servers.dto';
import { DeleteServerRequeteDto } from './dto/delete-servers.dto';

@Injectable()
export class ServerService {

  constructor(private prisma: PrismaService){}

  // Création d'un serveur
  async addServer(addServerDto: AddServerRequeteDto) {
    const { name, userId } = addServerDto;

    const server = await this.prisma.server.create({
      data: {
        id: uuidv4(),
        idUser: userId,
        name,
      },
    });

    return server;
  }

  // Récupérer tout les serveurs
  async getAllServer(): Promise<GetServersResponseDto[]> {
    const servers = await this.prisma.server.findMany();
    
    return servers.map(server => ({
      id: server.id,
      name: server.name,
      createdAt: server.createdAt,
    }));
  }

  // Récupérer un serveur avec son id
  async getServer(id: string): Promise<GetServerResponseDto | null> {
    const server = await this.prisma.server.findUnique({
      where: {
        id: id,
      },
    });

    if(server == null) return null;

    return {
      name: server.name,
      createdAt: server.createdAt,
    };
  }

  // Mettre à jour les données des serveurs
  async updateServer(id: string, data: Partial<UpdateServerRequeteDto>) {
    await this.prisma.server.update({
      where: { id },
        data,
    });
  }

  // Supprimer un serveur
  async deleteServer(deleteServerRequeteDto: DeleteServerRequeteDto) {
    const { id } = deleteServerRequeteDto;

    await this.prisma.server.delete({
      where: { id },
    });
  }
}
