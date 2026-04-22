import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetServerResponseDto } from './dto/get-server.dto';
import { UpdateServerRequeteDto } from './dto/update-server.dto';
import { v4 as uuidv4 } from 'uuid';
import { GetAllServersResponseDto } from './dto/get-servers.dto';
import { GetUsersToServerResponseDto } from './dto/get-usersToServer.dto';
import {
  GetServerForUser,
  PostServerForUser,
} from './dto/get-ServerForUser2.dto';

@Injectable()
export class ServerService {
  constructor(private prisma: PrismaService) {}

  // Création d'un serveur
  async addServer(
    serverName: string,
    description: string | undefined,
    imageUrl: string | null,
  ): Promise<PostServerForUser> {
    return await this.prisma.server.create({
      data: {
        id: uuidv4(),
        name: serverName,
        description: description, // Ajout de la description
        imageUrl: imageUrl, // Ajout de l'URL de l'icône
      },
      select: {
        id: true, // On ne retourne que l'ID comme défini dans ton type
      },
    });
  }

  // Récupérer tout les serveurs
  async getAllServer(): Promise<GetAllServersResponseDto[]> {
    return await this.prisma.server.findMany({
      select: {
        id: true,
        name: true,
        createdAt: true,
      },
    });
  }

  // Récupérer un serveur avec son id
  async getServer(
    getServerResponseDto: GetServerResponseDto,
  ): Promise<GetServerResponseDto | null> {
    const server = await this.prisma.server.findUnique({
      where: {
        id: getServerResponseDto.id,
      },
      select: {
        id: true,
        name: true,
        imageUrl: true,
        createdAt: true,
        users: true,
      },
    });

    if (server == null) return null;

    return server;
  }

  // Récupérer les utilisateurs d'un serveur
  async getUsersToServer(
    id: string,
  ): Promise<GetUsersToServerResponseDto | null> {
    const server = await this.prisma.server.findUnique({
      where: { id },

      select: {
        id: true,
        users: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (server == null) return null;

    return server;
  }

  // Ajouter un utilisateur à un serveur
  async addUserToServer(serverId: string, userId: string) {
    return await this.prisma.server.update({
      where: { id: serverId },
      data: {
        users: {
          connect: { id: userId },
        },
      },
      select: {
        id: true,
        name: true,
        createdAt: true,
        imageUrl: true,
      },
    });
  }

  // Retirer un utilisateur d'un serveur
  async removeUserFromServer(serverId: string, userId: string) {
    return await this.prisma.server.update({
      where: { id: serverId },
      data: {
        users: {
          disconnect: { id: userId },
        },
      },
    });
  }

  // Récupérer la liste des serveurs d'un utilisateur
  async getUserServers(userId: string): Promise<GetServerForUser[]> {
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

  // Récupérer la liste des utilisateurs d'un serveur
  async getUsersFromServer(serverId: string) {
    const server = await this.prisma.server.findUnique({
      where: { id: serverId },
      select: {
        users: {
          select: { id: true, name: true },
        },
      },
    });

    return server?.users ?? [];
  }

  // Récupérer le dernier server créé
  async getLastServer() {
    return await this.prisma.server.findFirst({
      orderBy: {
        createdAt: 'desc',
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

  // Permet de récupérer les utilisateur associés aux roles du serveur
  // en regroupant les utilisateur par rôle et en regroupant les utilisateurs sans rôle
  async getRolesOfServer(id: string) {
    return await this.prisma.server.findMany({
      where: { id },
      select: {
        roles: {
          select: {
            name: true,
            id: true,
            priority: true,
            serverId: true,
            users: {
              select: {
                id: true,
                name: true,
                roles: {
                  select: {
                    id: true,
                    priority: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
        users: {
          where: {
            roles: {
              none: {},
            },
          },
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  // Supprimer un serveur
  async deleteServer(id: string) {
    return this.prisma.server.delete({
      where: { id },
    });
  }

  async userHasAccessToServer(
    serverId: string,
    userId: string,
  ): Promise<boolean> {
    const server = await this.prisma.server.findFirst({
      where: {
        id: serverId,
        users: {
          some: { id: userId },
        },
      },
      select: { id: true },
    });

    return !!server;
  }
}
