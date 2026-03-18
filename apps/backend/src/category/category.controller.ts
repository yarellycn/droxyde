import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { AddCategoryRequeteDto } from './dto/add-category.dto';
import { GetCategoriesResponseDto } from './dto/get-categories.dto';
import { GetCategoryResponseDto } from './dto/get-category.dto';
import { UpdateCategoryRequeteDto } from './dto/update-category.dto';
import { CategoryService } from './category.service';
import { DeleteCategoryRequeteDto } from './dto/delete-category.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  async addCategory(@Body() addCategoryDto: AddCategoryRequeteDto) {
    await this.categoryService.addCategory(addCategoryDto);
  }

  @Get()
  async getAllCategories(): Promise<GetCategoriesResponseDto[]> {
    return this.categoryService.getAllCategories();
  }

  @Get(':id')
  async getCategory(
    @Param(':id') id: string,
  ): Promise<GetCategoryResponseDto | null> {
    return this.categoryService.getCategory(id);
  }

  @Patch(':id')
  async updateCategory(
    @Param(':id') id: string,
    @Body() data: Partial<UpdateCategoryRequeteDto>,
  ) {
    await this.categoryService.updateCategory(id, data);
  }

  @Delete(':id')
  async deleteCategory(
    @Param(':id') deleteCategoryDto: DeleteCategoryRequeteDto,
  ) {
    await this.categoryService.deleteCategory(deleteCategoryDto);
  }
}
