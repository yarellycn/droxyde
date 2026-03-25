import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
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

    if (roleExist) return;

    return await this.prisma.role.create({
      data: {
        id: uuidv4(),
        role: role,
        name: name,
        idServer: serverId,
        userId: userId,
      },
      select: {
        id: true,
      },
    });
  }

  async getUserRoles(serverId: string, userId: string) {
    return await this.prisma.role.findMany({
      where: {
        idServer: serverId,
        userId: userId,
      },
      select: {
        role: true,
      },
    });
  }

  // Récupérer tout les roles d'un serveur et les organiser pour un meilleur traitement côté front.
  // Exemple si j'ai une bdd :
  // admin   user1
  // admin   user2
  // mod     user3
  // member  user4

  // cette fonction retourne cela :
  // {
  //   admin: [
  //     { name: "user1", serverId: "server1" },
  //     { name: "user2", serverId: "server1" }
  //   ],
  //   mod: [
  //     { name: "user3", serverId: "server1" }
  //   ],
  //   member: [
  //     { name: "user4", serverId: "server1" }
  //   ]
  // }
  async getAllRoles(serverId: string) {
    const roles = await this.prisma.role.findMany({
      where: { idServer: serverId },
      select: {
        role: true,
        name: true,
        idServer: true,
        userId: true,
      },
    });

    // acc est le dictionnaire
    // item est une variable qui récupère par itération les éléments de contenus dans "role"
    const dict = roles.reduce(
      (acc, item) => {
        // Si le rôle n'existe pas dans le disctionnaire alors le creer
        if (!acc[item.role]) {
          acc[item.role] = [];
        }

        // Push les informations associés au role dans le catégorie item.role
        acc[item.role].push({
          name: item.name,
          userId: item.userId,
          serverId: item.idServer,
        });

        return acc;

        // Permet de mettre "{}" en valeur de départ du "acc" le Record permet de typer l'objet de cette manière :
        // {
        //   [role: string]: {
        //     name: string
        //     serverId: string
        //   }[]
        // }
      },
      {} as Record<
        string,
        { name: string; userId: string; serverId: string }[]
      >,
    );

    return dict;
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

  // Supprimer tout les roles d'un utilisateur d'un serveur
  async deleteAllRoles(serverId: string, userId: string) {
    return await this.prisma.role.deleteMany({
      where: {
        idServer: serverId,
        userId: userId,
      },
    });
  }
}
