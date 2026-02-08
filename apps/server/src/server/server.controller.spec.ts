import { Test, TestingModule } from '@nestjs/testing';
import { ServerService } from './server.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateServerRequeteDto } from './dto/update-server.dto';
import { DeleteChannelRequeteDto } from 'src/channel/dto/delete-channel.dto';

describe('ServerService', () => {
  let service: ServerService;
  let prisma: PrismaService;

  const mockServers = [
    { id: '1', name: 'Alice', createdAt: new Date() },
    { id: '2', name: 'Bob', createdAt: new Date() },
  ];

  const mockPrisma = {
    server: {
      findMany: jest.fn().mockResolvedValue(mockServers),
      findUnique: jest.fn().mockImplementation(({ where: { id } }) =>
        mockServers.find(s => s.id === id) || null
      ),
      update: jest.fn().mockResolvedValue(undefined),
      delete: jest.fn().mockResolvedValue(undefined),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ServerService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<ServerService>(ServerService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should return all servers', async () => {
    const result = await service.getAllServer();
    expect(result).toEqual(
      mockServers.map(s => ({ id: s.id, name: s.name, createdAt: s.createdAt }))
    );
    expect(prisma.server.findMany).toHaveBeenCalled();
  });

  it('should return a single server by id', async () => {
    const result = await service.getServer('1');
    expect(result).toEqual({
      name: 'Alice',
      createdAt: mockServers[0].createdAt,
    });
    expect(prisma.server.findUnique).toHaveBeenCalledWith({
      where: { id: '1' },
    });
  });

  it('should return null if server not found', async () => {
    const result = await service.getServer('nonexistent');
    expect(result).toBeNull();
  });

  it('should update a server', async () => {
    const data: Partial<UpdateServerRequeteDto> = { name: 'Alice Updated' };
    await service.updateServer('1', data);
    expect(prisma.server.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data,
    });
  });

  it('should delete a server', async () => {
    await service.deleteServer({id: '1'});
    expect(prisma.server.delete).toHaveBeenCalledWith({ where: { id: '1' } });
  });
});
