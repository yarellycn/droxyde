import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetUserResponseDto } from './dto/get-user.dto';
import { GetUsersResponseDto } from './dto/get-users.dto copy';
import { GetFriendDto } from './dto/get-friend.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  // Récupérer tout les utilisateurs
  async getAllUser(): Promise<GetUsersResponseDto[]> {
    const users = await this.prisma.user.findMany();

    return users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }));
  }

  // Récupérer un utilisateur avec son id
  async getUser(id: string): Promise<GetUserResponseDto | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
        userIdentifier: true,
      },
    });

    if (user == null) return null;

    return user;
  }

  // Récupérer la liste d'ami d'un utilisateur
  async getAllFriends(id: string): Promise<GetFriendDto | null> {
    const friends = await this.prisma.friend.findMany({
      where: {
        userId: id,
      },
      select: {
        accept: true,
        sender: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return { friends };
  }

  // Envoyer une demande d'ami à un utilisateur
  async sendFriendRequest(senderId: string, identifier: string) {
    const targetUser = await this.prisma.user.findUnique({
      where: { userIdentifier: identifier },
      select: { id: true },
    });

    if (!targetUser) {
      throw new Error('User not found');
    }

    return await this.prisma.friend.create({
      data: {
        senderId: senderId,
        userId: targetUser.id,
        accept: false,
      },
      select: {
        senderId: true,
        userId: true,
        accept: true,
      },
    });
  }

  // Répondre à la demande de l'utilisateur
  async responseFriendRequest(
    receiverId: string,
    senderId: string,
    response: boolean,
  ) {
    if (response) {
      await this.prisma.friend.update({
        where: {
          senderId_userId: {
            senderId: senderId,
            userId: receiverId,
          },
        },
        data: {
          accept: true,
        },
      });

      await this.prisma.friend.create({
        data: {
          senderId: receiverId,
          userId: senderId,
          accept: true,
        },
      });
    } else {
      await this.prisma.friend.delete({
        where: {
          senderId_userId: {
            senderId: senderId,
            userId: receiverId,
          },
        },
      });
    }
  }

  // Ajouter un rôle à un utilisateur
  async assignRole(userId: string, roleId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        roles: {
          connect: {
            id: roleId,
          },
        },
      },
    });
  }

  // Retirer un rôle à un utilisateur
  async unassign(userId: string, roleId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        roles: {
          disconnect: {
            id: roleId,
          },
        },
      },
    });
  }
}
