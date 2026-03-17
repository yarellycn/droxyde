import { Test, TestingModule } from '@nestjs/testing';
import { ChannelController } from './channel.controller';
import { ChannelService } from './channel.service';
import { AddChannelRequeteDto } from './dto/add-channel.dto';
import { UpdateChannelRequeteDto } from './dto/update-channel.dto';
import { DeleteChannelRequeteDto } from './dto/delete-channel.dto';

describe('ChannelController', () => {
  let controller: ChannelController;
  let service: ChannelService;

  const mockChannels = [
    { id: '1', name: 'General', createdAt: new Date() },
    { id: '2', name: 'Random', createdAt: new Date() },
  ];

  const mockChannelService = {
    addChannel: jest.fn().mockResolvedValue(undefined),
    getAllChannel: jest.fn().mockResolvedValue(mockChannels),
    getChannel: jest
      .fn()
      .mockImplementation(
        (id: string) => mockChannels.find((c) => c.id === id) || null,
      ),
    updateChannel: jest.fn().mockResolvedValue(undefined),
    deleteChannel: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChannelController],
      providers: [{ provide: ChannelService, useValue: mockChannelService }],
    }).compile();

    controller = module.get<ChannelController>(ChannelController);
    service = module.get<ChannelService>(ChannelService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('addChannel', () => {
    it('should call channelService.addChannel with correct data', async () => {
      const addChannelDto: AddChannelRequeteDto = {
        name: 'New Channel',
      } as AddChannelRequeteDto;

      await controller.addChannel(addChannelDto);

      expect(service.addChannel).toHaveBeenCalledWith(addChannelDto);
      expect(service.addChannel).toHaveBeenCalledTimes(1);
    });
  });

  describe('getAllChannels', () => {
    it('should return all channels', async () => {
      const result = await controller.getAllChannels();

      expect(result).toEqual(mockChannels);
      expect(service.getAllChannel).toHaveBeenCalled();
      expect(service.getAllChannel).toHaveBeenCalledTimes(1);
    });
  });

  describe('getChannel', () => {
    it('should return a single channel by id', async () => {
      const result = await controller.getChannel('1');

      expect(result).toEqual(mockChannels[0]);
      expect(service.getChannel).toHaveBeenCalledWith('1');
      expect(service.getChannel).toHaveBeenCalledTimes(1);
    });

    it('should return null if channel not found', async () => {
      const result = await controller.getChannel('nonexistent');

      expect(result).toBeNull();
      expect(service.getChannel).toHaveBeenCalledWith('nonexistent');
    });
  });

  describe('updateChannel', () => {
    it('should call channelService.updateChannel with correct parameters', async () => {
      const updateData: Partial<UpdateChannelRequeteDto> = {
        name: 'Updated Channel',
      };

      await controller.updateChannel('1', updateData);

      expect(service.updateChannel).toHaveBeenCalledWith('1', updateData);
      expect(service.updateChannel).toHaveBeenCalledTimes(1);
    });

    it('should handle partial updates', async () => {
      const partialUpdate: Partial<UpdateChannelRequeteDto> = {
        name: 'Partial Update',
      };

      await controller.updateChannel('2', partialUpdate);

      expect(service.updateChannel).toHaveBeenCalledWith('2', partialUpdate);
    });
  });

  describe('deleteChannel', () => {
    it('should call channelService.deleteChannel with correct DTO', async () => {
      const deleteChannelDto: DeleteChannelRequeteDto = {
        id: '1',
      } as DeleteChannelRequeteDto;

      await controller.deleteChannel(deleteChannelDto);

      expect(service.deleteChannel).toHaveBeenCalledWith(deleteChannelDto);
      expect(service.deleteChannel).toHaveBeenCalledTimes(1);
    });
  });
});
