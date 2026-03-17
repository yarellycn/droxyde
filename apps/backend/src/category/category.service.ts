import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetCategoryResponseDto } from './dto/get-category.dto';
import { UpdateCategoryRequeteDto } from './dto/update-category.dto';
import { GetCategoriesResponseDto } from './dto/get-categories.dto';
import { DeleteCategoryRequeteDto } from './dto/delete-category.dto';
import { AddCategoryRequeteDto } from './dto/add-category.dto';
import { AddChannelToCategoryRequeteDto } from './dto/add-channelToCategory.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  // Création d'une catégorie
  async addCategory(addCategoryDto: AddCategoryRequeteDto) {
    return await this.prisma.category.create({
      data: {
        id: uuidv4(),
        idServer: addCategoryDto.serverId,
        name: addCategoryDto.name,
      },
    });
  }

  // Ajouter un channel existant à une catégorie
  async addChannelToCategory(
    addChannelToCategoryDto: AddChannelToCategoryRequeteDto,
  ) {
    return await this.prisma.category.update({
      where: {
        id: addChannelToCategoryDto.idCategory,
      },
      data: {
        channels: {
          connect: { id: addChannelToCategoryDto.idChannel },
        },
      },
    });
  }

  // Récupérer toutes les catégories
  async getAllCategories(): Promise<GetCategoriesResponseDto[]> {
    return await this.prisma.category.findMany({
      select: {
        id: true,
        name: true,
        channels: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
      },
    });
  }

  // Récupérer une catégorie avec son id
  async getCategory(id: string): Promise<GetCategoryResponseDto | null> {
    const category = await this.prisma.category.findUnique({
      where: {
        id: id,
      },
      select: {
        id: true,
        name: true,
        channels: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
      },
    });

    if (category == null) return null;

    return category;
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

    await this.prisma.category.delete({
      where: { id },
    });
  }
}
