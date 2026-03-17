import { Test, TestingModule } from '@nestjs/testing';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { AddCategoryRequeteDto } from './dto/add-category.dto';
import { UpdateCategoryRequeteDto } from './dto/update-category.dto';
import { DeleteCategoryRequeteDto } from './dto/delete-category.dto';

describe('CategoryController', () => {
  let controller: CategoryController;
  let service: CategoryService;

  const mockCategories = [
    { id: '1', name: 'Technology', createdAt: new Date() },
    { id: '2', name: 'Science', createdAt: new Date() },
  ];

  const mockCategoryService = {
    addCategory: jest.fn().mockResolvedValue(undefined),
    getAllCategories: jest.fn().mockResolvedValue(mockCategories),
    getCategory: jest
      .fn()
      .mockImplementation(
        (id: string) => mockCategories.find((c) => c.id === id) || null,
      ),
    updateCategory: jest.fn().mockResolvedValue(undefined),
    deleteCategory: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoryController],
      providers: [{ provide: CategoryService, useValue: mockCategoryService }],
    }).compile();

    controller = module.get<CategoryController>(CategoryController);
    service = module.get<CategoryService>(CategoryService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('addCategory', () => {
    it('should call categoryService.addCategory with correct data', async () => {
      const addCategoryDto: AddCategoryRequeteDto = {
        name: 'New Category',
      } as AddCategoryRequeteDto;

      await controller.addCategory(addCategoryDto);

      expect(service.addCategory).toHaveBeenCalledWith(addCategoryDto);
      expect(service.addCategory).toHaveBeenCalledTimes(1);
    });
  });

  describe('getAllCategories', () => {
    it('should return all categories', async () => {
      const result = await controller.getAllCategories();

      expect(result).toEqual(mockCategories);
      expect(service.getAllCategories).toHaveBeenCalled();
      expect(service.getAllCategories).toHaveBeenCalledTimes(1);
    });
  });

  describe('getCategory', () => {
    it('should return a single category by id', async () => {
      const result = await controller.getCategory('1');

      expect(result).toEqual(mockCategories[0]);
      expect(service.getCategory).toHaveBeenCalledWith('1');
      expect(service.getCategory).toHaveBeenCalledTimes(1);
    });

    it('should return null if category not found', async () => {
      const result = await controller.getCategory('nonexistent');

      expect(result).toBeNull();
      expect(service.getCategory).toHaveBeenCalledWith('nonexistent');
    });
  });

  describe('updateCategory', () => {
    it('should call categoryService.updateCategory with correct parameters', async () => {
      const updateData: Partial<UpdateCategoryRequeteDto> = {
        name: 'Updated Category',
      };

      await controller.updateCategory('1', updateData);

      expect(service.updateCategory).toHaveBeenCalledWith('1', updateData);
      expect(service.updateCategory).toHaveBeenCalledTimes(1);
    });

    it('should handle partial updates', async () => {
      const partialUpdate: Partial<UpdateCategoryRequeteDto> = {
        name: 'Partial Update',
      };

      await controller.updateCategory('2', partialUpdate);

      expect(service.updateCategory).toHaveBeenCalledWith('2', partialUpdate);
    });
  });

  describe('deleteCategory', () => {
    it('should call categoryService.deleteCategory with correct DTO', async () => {
      const deleteCategoryDto: DeleteCategoryRequeteDto = {
        id: '1',
      } as DeleteCategoryRequeteDto;

      await controller.deleteCategory(deleteCategoryDto);

      expect(service.deleteCategory).toHaveBeenCalledWith(deleteCategoryDto);
      expect(service.deleteCategory).toHaveBeenCalledTimes(1);
    });
  });
});
