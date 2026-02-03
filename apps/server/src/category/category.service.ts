import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetCategoryResponseDto } from './dto/get-category.dto';
import { UpdateCategoryRequeteDto } from './dto/update-category.dto';
import { GetCategoriesResponseDto } from './dto/get-categories.dto';
import { AddCategoryRequeteDto } from './dto/add-category.dto';
import { DeleteCategoryRequeteDto } from './dto/delete-category.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CategoryService {

  constructor(private prisma: PrismaService){}

  // Création d'une catégorie
  async addCategory(addCategoryDto: AddCategoryRequeteDto) {
    const { name, serverId } = addCategoryDto;

    return await this.prisma.category.create({
      data: {
        id: uuidv4(),
        idServer: serverId,
        name: name,
      },
    });
  }

  // Récupérer toutes les catégories
  async getAllCategories(): Promise<GetCategoriesResponseDto[]> {
    const categories = await this.prisma.category.findMany();
    
    return categories.map(category => ({
      id: category.id,
      idServer: category.idServer,
      idChannel: category.idChannel,
      name: category.name,
    }));
  }

  // Récupérer une catégorie avec son id
  async getCategory(id: string): Promise<GetCategoryResponseDto | null> {
    const category = await this.prisma.category.findUnique({
      where: {
        id: id,
      },
    });

    if(category == null) return null;

    return {
      idServer: category.idServer,
      idChannel: category.idChannel,
      name: category.name,
    };
  }

  // Mettre à jour les données d'une catégorie
  async updateCategory(id: string, data: Partial<UpdateCategoryRequeteDto>) {
    await this.prisma.category.update({
      where: { id },
        data,
    });
  }

  // Supprimer une catégorie
  async deleteCategory(deleteCategoryRequeteDto: DeleteCategoryRequeteDto) {
    const { id } = deleteCategoryRequeteDto;

    await this.prisma.server.delete({
      where: { id },
    });
  }
}
