import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AddChannelRequeteDto } from './dto/add-channel.dto';
import { GetChannelsResponseDto } from './dto/get-channels.dto';
import { GetChannelResponseDto } from './dto/get-channel.dto';
import { UpdateChannelRequeteDto } from './dto/update-channel.dto';
import { ChannelService } from './channel.service';
import { DeleteChannelRequeteDto } from './dto/delete-channel.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('channel')
export class ChannelController {
  constructor(private readonly channelService: ChannelService) {}

  @Post()
  async addChannel(@Body() addChannelDto: AddChannelRequeteDto) {
    this.channelService.addChannel(addChannelDto);
  }
  
  @Get()
  async getAllChannels(): Promise<GetChannelsResponseDto[]> {
    return this.channelService.getAllChannel();
  }
  
  @Get(':id')
  async getChannel(@Param(':id') id: string): Promise<GetChannelResponseDto | null> {
    return this.channelService.getChannel(id);
  }

  @Patch(':id')
  async updateChannel(
    @Param(':id') id: string,
    @Body() data: Partial<UpdateChannelRequeteDto>,
  ) {
    this.channelService.updateChannel(id, data);
  }

  @Delete(":id")
  async deleteChannel(@Param(':id') deleteChannelDto: DeleteChannelRequeteDto) {
    this.channelService.deleteChannel(deleteChannelDto);
  }
}