import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) {}

  // Creer un rôle dans un serveur
  async addRole(serverId: string, name: string) {
    await this.prisma.role.create({
      data: {
        name: name,
        server: {
          connect: { id: serverId },
        },
      },
    });
  }

  // Supprimer le role d'un utilisateur d'un serveur
  async deleteRole(id: string) {
    return await this.prisma.role.delete({
      where: { id },
    });
  }
}
