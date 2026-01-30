import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma.service';

//Utilise Prisma pour communiquer avec la base de données PostgreSQL.

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

//createUserDto - Objet contenant les données du nouvel utilisateur

  async create(createUserDto: CreateUserDto) {
    return this.prisma.user.create({
      data: {
        username: createUserDto.username,
        email: createUserDto.email,

        // Note : Le mot de passe est stocké en clair pour l'instant
        // TODO: Ajouter bcrypt pour hasher le password avant stockage

        passwordHash: createUserDto.password,  
        avatar: createUserDto.avatar,
        telephone: createUserDto.telephone,
        // status et lastLogin utilisent leurs valeurs par défaut du schema Prisma
      },
    });
  }

  //Récupère tous les utilisateurs de la base de données.

  findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        avatar: true,
        telephone: true,
        status: true,
        createdAt: true,

        // passwordHash est volontairement exclu pour ne pas l'exposer

      },
    });
  }

  //Récupère un utilisateur spécifique par son ID.

  findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        avatar: true,
        telephone: true,
        status: true,
        createdAt: true,
      },
    });
  }
  //Met à jour partiellement un utilisateur existant.
  //Seuls les champs fournis dans updateUserDto seront modifiés.
  //Exemple : Si on envoie seulement email: "new@mail.com" 
  //seul l'email sera changé, les autres champs restent intacts.

  async update(id: number, updateUserDto: UpdateUserDto) { 

    // Objet temporaire qui contiendra uniquement les champs à modifier
    
    const data: any = {}; 
    if (updateUserDto.username) data.username = updateUserDto.username;
    if (updateUserDto.email) data.email = updateUserDto.email;
    if (updateUserDto.avatar) data.avatar = updateUserDto.avatar;
    if (updateUserDto.telephone) data.telephone = updateUserDto.telephone;
    if (updateUserDto.password) data.passwordHash = updateUserDto.password;

    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  //Supprime définitivement un utilisateur de la base de données.

  remove(id: number) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}
