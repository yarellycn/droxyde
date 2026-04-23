import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetUsersResponseDto } from './dto/get-users.dto copy';
import {
  FriendWithUsers,
  GetFriendPendingDto,
  GetFriendWaitingDto,
} from './dto/get-friend.dto';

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
  async getUser(id: string) {
    return await this.prisma.user.findUnique({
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
  }

  // Récupérer un utilisateur avec son identifier
  async getUserByIdentifier(identifier: string) {
    return await this.prisma.user.findUnique({
      where: { userIdentifier: identifier },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
        userIdentifier: true,
      },
    });
  }

  async getFriend(id: string) {
    const friends = (await this.prisma.friend.findMany({
      where: {
        accept: true,
        OR: [{ senderId: id }, { receiverId: id }],
      },
      select: {
        sender: {
          select: {
            id: true,
            name: true,
          },
        },
        receiver: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })) as FriendWithUsers[];

    return friends.map((friend) => {
      const isSender = friend.sender.id === id;

      return isSender ? friend.receiver : friend.sender;
    });
  }

  // Récupère la liste à qui les demande on été fait et qui sont en attente
  async getWaitingFriends(id: string): Promise<GetFriendWaitingDto | null> {
    return this.prisma.friend.findMany({
      where: { senderId: id },
      select: {
        accept: true,
        receiver: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  // Récupère la liste des demandes d'ami reçue en attente de réponse
  async getPendingFriends(id: string): Promise<GetFriendPendingDto | null> {
    return this.prisma.friend.findMany({
      where: { receiverId: id },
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
        receiverId: targetUser.id,
        accept: false,
      },
    });
  }

  // Répondre à la demande de l'utilisateur
  async responseFriendRequest(receiverId: string, senderId: string) {
    await this.prisma.friend.update({
      where: {
        senderId_receiverId: {
          senderId: senderId,
          receiverId: receiverId,
        },
      },
      data: {
        accept: true,
      },
    });
  }

  // Refuser une demande d'ami
  async declineFriendRequest(receiverId: string, senderId: string) {
    await this.prisma.friend.delete({
      where: {
        senderId_receiverId: {
          senderId: senderId,
          receiverId: receiverId,
        },
      },
    });
  }

  // Retirer un ami de sa liste
  async removeFriend(receiverId: string, senderId: string) {
    await this.prisma.friend.deleteMany({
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
        ],
      },
    });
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
