import { Injectable } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InviteLinkService {
  constructor(private prisma: PrismaService) {}

  // Creer un nouveau token lié à un serveur puis retourne le token qui est automatiquement
  // copié dans le presse-papier de l'utilisateur. Si le serveur est déjà lié à un token, alors
  // aucune création de token ne se fera juste la copie sera effectué.
  async createToken(serverId: string) {
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    // Récupère le token si il existe déjà
    let existLink = await this.prisma.inviteLink.findFirst({
      where: { serverId },
      select: {
        token: true,
      },
    });

    // Creer un nouveau token si il n'existe pas
    if (existLink == null) {
      existLink = await this.prisma.inviteLink.create({
        data: {
          token: randomBytes(4).toString('hex'),
          serverId: serverId,
        },
        select: {
          token: true,
        },
      });
    }

    // Retourne un lien personnalisé avec le token
    return `${frontendUrl}/invite/${existLink.token}`;
  }

  // Retourne le lien associé au token
  async findServer(token: string) {
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const wrapToken = token.replace(`${frontendUrl}/invite/`, '');
    return await this.prisma.inviteLink.findUnique({
      where: { token: wrapToken },
      select: {
        serverId: true,
      },
    });
  }

  async inviteResolve(token: string) {
    return await this.prisma.inviteLink.findUnique({
      where: { token: token },
      select: {
        serverId: true,
      },
    });
  }
}
