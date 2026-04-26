import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateRole } from 'src/server/dto/get-servers.dto';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) {}

  // Creer un rôle
  async createRole(serverId: string, name: string, priority: number) {
    return await this.prisma.role.create({
      data: {
        name,
        priority,
        server: {
          connect: { id: serverId },
        },
      },
    });
  }

  // Attribuer un utilisateur à un role
  async addUserToRole(userId: string, roleId: string) {
    await this.prisma.role.update({
      where: { id: roleId },
      data: {
        users: {
          connect: { id: userId },
        },
      },
    });
  }

  // Retirer un utilisateur à un role
  async removeUserToRole(userId: string, roleId: string) {
    await this.prisma.role.update({
      where: { id: roleId },
      data: {
        users: {
          disconnect: { id: userId },
        },
      },
    });
  }

  // Mettre à jour les données des rôles
  async updateRoleData(id: string, data: Partial<UpdateRole>) {
    await this.prisma.role.update({
      where: { id },
      data,
    });
  }

  // Récupérer les rôles d'un serveur
  async getRoleFromServer(serverId: string) {
    return await this.prisma.role.findMany({
      where: { serverId },
      orderBy: {
        priority: 'asc',
      },
      select: {
        id: true,
        priority: true,
        name: true,
        users: {
          select: {
            id: true,
          },
        },
      },
    });
  }

  async deleteRole(roleId: string) {
    return await this.prisma.role.delete({
      where: { id: roleId },
    });
  }
}
