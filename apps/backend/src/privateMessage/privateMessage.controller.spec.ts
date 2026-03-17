import { Test, TestingModule } from '@nestjs/testing';
import { MessageController } from './privateMessage.controller';
import { MessageService } from './privateMessage.service';
import { AddMessageRequeteDto } from './dto/add-message.dto';
import { UpdateMessageRequeteDto } from './dto/update-message.dto';
import { DeleteMessageRequeteDto } from './dto/delete-message.dto';

describe('MessageController', () => {
  let controller: MessageController;
  let service: MessageService;

  const mockMessages = [
    {
      id: '1',
      name: 'Message 1',
      message: 'Hello World',
      idUser: 'user1',
      idChannel: 'channel1',
      createdAt: new Date(),
    },
    {
      id: '2',
      name: 'Message 2',
      message: 'Test message',
      idUser: 'user2',
      idChannel: 'channel1',
      createdAt: new Date(),
    },
  ];

  const mockMessageService = {
    addMessage: jest.fn().mockResolvedValue(undefined),
    getAllMessages: jest.fn().mockResolvedValue(mockMessages),
    getMessage: jest
      .fn()
      .mockImplementation(
        (id: string) => mockMessages.find((m) => m.id === id) || null,
      ),
    updateMessage: jest.fn().mockResolvedValue(undefined),
    deleteMessage: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MessageController],
      providers: [{ provide: MessageService, useValue: mockMessageService }],
    }).compile();

    controller = module.get<MessageController>(MessageController);
    service = module.get<MessageService>(MessageService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('addMessage', () => {
    it('should call messageService.addMessage with correct data', async () => {
      const addMessageDto: AddMessageRequeteDto = {
        name: 'New message',
        message: 'This is a new message',
        idUser: 'user1',
        idChannel: 'channel1',
      } as AddMessageRequeteDto;

      await controller.addMessage(addMessageDto);

      expect(service.addMessage).toHaveBeenCalledWith(addMessageDto);
      expect(service.addMessage).toHaveBeenCalledTimes(1);
    });
  });

  describe('getAllMessages', () => {
    it('should return all messages', async () => {
      const result = await controller.getAllMessages();

      expect(result).toEqual(mockMessages);
      expect(service.getAllMessages).toHaveBeenCalled();
      expect(service.getAllMessages).toHaveBeenCalledTimes(1);
    });
  });

  describe('getMessage', () => {
    it('should return a single message by id', async () => {
      const result = await controller.getMessage('1');

      expect(result).toEqual(mockMessages[0]);
      expect(service.getMessage).toHaveBeenCalledWith('1');
      expect(service.getMessage).toHaveBeenCalledTimes(1);
    });

    it('should return null if message not found', async () => {
      const result = await controller.getMessage('nonexistent');

      expect(result).toBeNull();
      expect(service.getMessage).toHaveBeenCalledWith('nonexistent');
    });
  });

  describe('updateMessage', () => {
    it('should call messageService.updateMessage with correct parameters', async () => {
      const updateData: Partial<UpdateMessageRequeteDto> = {
        message: 'Updated message content',
      };

      await controller.updateMessage('1', updateData);

      expect(service.updateMessage).toHaveBeenCalledWith('1', updateData);
      expect(service.updateMessage).toHaveBeenCalledTimes(1);
    });

    it('should handle partial updates', async () => {
      const partialUpdate: Partial<UpdateMessageRequeteDto> = {
        message: 'Partial update content',
      };

      await controller.updateMessage('2', partialUpdate);

      expect(service.updateMessage).toHaveBeenCalledWith('2', partialUpdate);
    });
  });

  describe('deleteMessage', () => {
    it('should call messageService.deleteMessage with correct DTO', async () => {
      const deleteMessageDto: DeleteMessageRequeteDto = {
        id: '1',
      } as DeleteMessageRequeteDto;

      await controller.deleteMessage(deleteMessageDto);

      expect(service.deleteMessage).toHaveBeenCalledWith(deleteMessageDto);
      expect(service.deleteMessage).toHaveBeenCalledTimes(1);
    });
  });
});
