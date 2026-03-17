import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './notify.controller';
import { UserService } from './notify.service';
import { GetUserResponseDto } from './dto/get-user.dto';
import { GetUsersResponseDto } from './dto/get-users.dto copy';
import { UpdateUsersRequeteDto } from './dto/update-user.dto';

describe('UserController', () => {
  let userController: UserController;
  let userService: UserService;

  // Mock des données pour les tests
  const mockUsers: GetUsersResponseDto[] = [
    {
      id: '1',
      name: 'Alice',
      email: 'alice@mail.com',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Bob',
      email: 'bob@mail.com',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const mockUser: GetUserResponseDto = {
    name: 'Alice',
    email: 'alice@mail.com',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockUserService = {
    getAllUser: jest.fn().mockResolvedValue(mockUsers),
    getUser: jest.fn().mockResolvedValue(mockUser),
    updateUser: jest.fn().mockResolvedValue(undefined),
    deleteUser: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [{ provide: UserService, useValue: mockUserService }],
    }).compile();

    userController = module.get<UserController>(UserController);
    userService = module.get<UserService>(UserService);
  });

  describe('getAllUsers', () => {
    it('should return an array of users', async () => {
      const result = await userController.getAllUsers();
      expect(result).toEqual(mockUsers);
      expect(mockUserService.getAllUser).toHaveBeenCalled();
    });
  });

  describe('getUser', () => {
    it('should return a single user by id', async () => {
      const result = await userController.getUser('1');
      expect(result).toEqual(mockUser);
      expect(mockUserService.getUser).toHaveBeenCalledWith('1');
    });
  });

  describe('updateUser', () => {
    it('should call updateUser with correct parameters', async () => {
      const data: Partial<UpdateUsersRequeteDto> = { name: 'Alice Updated' };
      await userController.updateUser('1', data);
      expect(mockUserService.updateUser).toHaveBeenCalledWith('1', data);
    });
  });

  describe('deleteUser', () => {
    it('should call deleteUser with correct id', async () => {
      await userController.deleteUser('1');
      expect(mockUserService.deleteUser).toHaveBeenCalledWith('1');
    });
  });
});
