import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) {}

  // Creer un rôle dans un serveur
  async addRole(serverId: string, name: string, priority: string) {
    return this.prisma.role.create({
      data: {
        name: name,
        priority: priority,
        server: {
          connect: { id: serverId },
        },
      },
      select: {
        id: true,
        name: true,
        priority: true,
      },
    });
  }

  async updateRoles(roles: { id: string; priority: string }[]) {
    return await this.prisma.$transaction(
      roles.map((role) =>
        this.prisma.role.update({
          where: { id: role.id },
          data: { priority: role.priority },
        }),
      ),
    );
  }
  // Supprimer le role d'un utilisateur d'un serveur
  async deleteRole(id: string) {
    return await this.prisma.role.delete({
      where: { id },
    });
  }
}
