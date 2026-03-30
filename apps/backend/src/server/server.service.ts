import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetServerResponseDto } from './dto/get-server.dto';
import { UpdateServerRequeteDto } from './dto/update-server.dto';
import { v4 as uuidv4 } from 'uuid';
import { GetServersResponseDto } from './dto/get-servers.dto';
import { AddServerRequeteDto } from './dto/add-servers.dto';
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
    addServerDto: AddServerRequeteDto,
  ): Promise<PostServerForUser> {
    return await this.prisma.server.create({
      data: {
        id: uuidv4(),
        name: addServerDto.name,
      },
      select: {
        id: true,
      },
    });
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
        avatar: true,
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
