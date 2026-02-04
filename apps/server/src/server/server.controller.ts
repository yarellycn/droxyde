import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ServerService } from './server.service';
import { GetServersResponseDto } from './dto/get-servers.dto';
import { GetServerResponseDto } from './dto/get-server.dto';
import { UpdateServerRequeteDto } from './dto/update-server.dto';
import { AddServerRequeteDto } from './dto/add-servers.dto';
import { DeleteServerRequeteDto } from './dto/delete-servers.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('servers')
export class ServerController {
  constructor(private readonly serverService: ServerService) {}

  @Post()
  async addServer(@Body() addServerDto: AddServerRequeteDto) {
    this.serverService.addServer(addServerDto);
  }
  
  @Get()
  async getAllServers(): Promise<GetServersResponseDto[]> {
    return this.serverService.getAllServer();
  }
  
  @Get(':id')
  async getServer(@Param(':id') id: string): Promise<GetServerResponseDto | null> {
    return this.serverService.getServer(id);
  }

  @Patch(':id')
  async updateServer(
    @Param(':id') id: string,
    @Body() data: Partial<UpdateServerRequeteDto>,
  ) {
    this.serverService.updateServer(id, data);
  }

  @Delete(":id")
  async deleteServer(@Param(':id') deleteServerDto: DeleteServerRequeteDto) {
    this.serverService.deleteServer(deleteServerDto);
  }
}