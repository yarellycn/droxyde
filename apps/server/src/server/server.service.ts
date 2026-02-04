import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetServerResponseDto } from './dto/get-server.dto';
import { UpdateServerRequeteDto } from './dto/update-server.dto';
import { v4 as uuidv4 } from 'uuid';
import { GetServersResponseDto } from './dto/get-servers.dto';
import { AddServerRequeteDto } from './dto/add-servers.dto';
import { DeleteServerRequeteDto } from './dto/delete-servers.dto';
import { GetUsersToServerResponseDto } from './dto/get-usersToServer.dto';
import { AddUserToServerRequeteDto } from './dto/add-UserToServerRequeteDto.dto';
import { RemoveUserFromServerRequeteDto } from './dto/remove-UserFromServerRequeteDto.dto';
import { GetServerForUser } from './dto/get-ServerForUser2.dto';

@Injectable()
export class ServerService {

  constructor(private prisma: PrismaService){}

  // Création d'un serveur
  async addServer(addServerDto: AddServerRequeteDto) {
  const server = await this.prisma.server.create({
    data: {
      id: uuidv4(),
      name: addServerDto.name,
    },
    select: {
      id: true,
    },
  });

  return server;
}


  // Récupérer tout les serveurs
  async getAllServer(): Promise<GetServersResponseDto[]> {
    return await this.prisma.server.findMany({
      select: {
        id: true,
        name: true,
        createdAt: true,
        users: {
          select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
          },
        },
      },
    });
  }

  // Récupérer un serveur avec son id
  async getServer(getServerResponseDto: GetServerResponseDto): Promise<GetServerResponseDto | null> {
    const server = await this.prisma.server.findUnique({
      where: {
        id: getServerResponseDto.id,
      },
      select: {
        id: true,
        name: true,
        createdAt: true,
        users: true,
      },
    });

    if(server == null) return null;

    return server;
  }

  // Récupérer les utilisateurs d'un serveur
  async getUsersToServer(id: string): Promise<GetUsersToServerResponseDto | null> {
    const server = await this.prisma.server.findUnique({
      where: { id },

      select: {
        id: true,
        users: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        },
      }
    });

    if (server == null) return null;

    return server;
  }

  // Ajouter un utilisateur à un serveur
  async addUserToServer(addUserToServerRequeteDto: AddUserToServerRequeteDto, userId: string) {
    return await this.prisma.server.update({
      where: { id: addUserToServerRequeteDto.serverId },
      data: {
        users: {
          connect: { id: userId }
        },
      },
    });
  }

  // Retirer un utilisateur d'un serveur
  async removeUserFromServer(serverId: string, userId: string) {
    return await this.prisma.server.update({
      where: { id: serverId },
      data: {
        users: {
          disconnect: { id: userId }
        },
      },
    });
  }

  // Récupérer la liste des serveurs d'un utilisateur
  async getServerForUser(userId: string): Promise<GetServerForUser[]> {
    return await this.prisma.server.findMany({
      where: {
        users: {
          some: {
            id: userId,
          },
        },
      },
    });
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
