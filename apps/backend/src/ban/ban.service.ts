import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class BanService {
  constructor(private prisma: PrismaService) {}

  // Ajout d'un joueur banni
  async banUser(
    userId: string,
    serverId: string,
    expiresAt: Date,
    name: string,
  ) {
    await this.prisma.ban.create({
      data: {
        userId: userId,
        serverId: serverId,
        expiresAt: expiresAt,
        name: name,
      },
    });
  }

  async unbanUser(serverId: string, userId: string) {
    await this.prisma.ban.deleteMany({
      where: { userId: userId, serverId: serverId },
    });
  }

  // Unban automatique de l'utilisateur dans la bdd
  @Cron('* * * * *')
  async automaticUnBanUser(): Promise<void> {
    // Le cron pose problème aux types quoi qu'il arrive le linter génère une erreur à ce niveau donc l'erreur
    // de linter sera désactivé

    await this.prisma.ban.deleteMany({
      where: { expiresAt: { lt: new Date() } },
    });
  }

  // Vérification que l'utilisateur est banni ou non du serveur visé
  async checkUserBan(serverId: string, userId: string) {
    return await this.prisma.ban.findMany({
      where: { serverId: serverId, userId: userId },
    });
  }

  // Récupération de la liste des utilisateurs ban d'un serveur
  async userBanList(serverId: string) {
    return await this.prisma.ban.findMany({
      where: { serverId: serverId },
      select: {
        userId: true,
        expiresAt: true,
        name: true,
      },
    });
  }
}
