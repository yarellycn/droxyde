import { Injectable, Param } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetUserResponseDto } from './dto/get-user.dto';
import { GetUsersResponseDto } from './dto/get-users.dto copy';
import { UpdateUsersRequeteDto } from './dto/update-user.dto';
import { DeleteUserRequeteDto } from './dto/delete-user.dto';

@Injectable()
export class UserService {

  constructor(private prisma: PrismaService){}

  // Récupérer tout les utilisateurs
  async getAllUser(): Promise<GetUsersResponseDto[]> {
    const users = await this.prisma.user.findMany();
    
    return users.map(user => ({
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
      where: {
        id: id,
      },
    });

    if(user == null) return null;

    return {
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  // Mettre à jour les données des utilisateurs
  async updateUser(id: string, data: Partial<UpdateUsersRequeteDto>) {
    await this.prisma.user.update({
      where: { id },
        data,
    });
  }

  // Supprimer un compte utilisateur
  async deleteUser(@Param() deleteUserRequeteDto: DeleteUserRequeteDto) {
    const { id } = deleteUserRequeteDto;

    await this.prisma.user.delete({
      where: { id },
    });
  }
}
