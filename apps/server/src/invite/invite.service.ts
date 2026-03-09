import { Injectable } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class InviteLinkService {

  constructor(private prisma: PrismaService){}

  // Creer un nouveau token lié à un serveur puis retourne le token qui est automatiquement
  // copié dans le presse-papier de l'utilisateur. Si le serveur est déjà lié à un token, alors
  // aucune création de token ne se fera juste la copie sera effectué.
  async createToken(link: string) {

    // Récupère le token si il existe déjà
    let existLink = await this.prisma.inviteLink.findUnique({
      where: { link },
      select: {
        token: true,
      }
    })
    
    // Creer un nouveau token si il n'existe pas
    if(existLink == null) {
      existLink = await this.prisma.inviteLink.create({
        data: {
          token: randomBytes(4).toString('hex'),
          link: link,
        },
        select: {
          token: true,
        }
      })
    }

    // Retourne un lien personnalisé avec le token
    return `http://localhost:3000/invite/${existLink.token}`;
  }

  // Retourne le lien associé au token
  async findServer(token: string) {
    const wrapToken = token.replace("http://localhost:3000/invite/", "");
    return await this.prisma.inviteLink.findUnique({
      where: { token: wrapToken },
      select: {
        link: true,
      }
    })
  }
}
