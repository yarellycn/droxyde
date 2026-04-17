import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { AddChannelBodyDto, AddChannelParamDto } from './dto/add-channel.dto';
import {
  GetChannelsParamDto,
  GetChannelsResponseDto,
  PostChannelsResponseDto,
} from './dto/get-channels.dto';
import {
  UpdateChannelparamDto,
  UpdateChannelRequeteDto,
} from './dto/update-channel.dto';
import { ChannelService } from './channel.service';
import { DeleteChannelParamDto } from './dto/delete-channel.dto';
import {
  GetChannelParamDto,
  GetChannelResponseDto,
} from './dto/get-channel.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('channels')
export class ChannelController {
  constructor(private readonly channelService: ChannelService) {}

  @Get(':id')
  async getChannel(
    @Param() params: GetChannelParamDto,
  ): Promise<GetChannelResponseDto | null> {
    return await this.channelService.getChannel(params.id);
  }

  @Patch(':id')
  async updateChannel(
    @Param() params: UpdateChannelparamDto,
    @Body() data: Partial<UpdateChannelRequeteDto>,
  ) {
    return await this.channelService.updateChannel(params.id, data);
  }

  @Delete(':id')
  async deleteChannel(@Param() params: DeleteChannelParamDto) {
    return await this.channelService.deleteChannel(params.id);
  }
}

@Controller('servers')
export class ChannelServerController {
  constructor(private readonly channelService: ChannelService) {}

  @Post(':serverId/channels')
  async addChannel(
    @Body() body: AddChannelBodyDto,
    @Param() params: AddChannelParamDto,
  ): Promise<PostChannelsResponseDto> {
    return await this.channelService.addChannel(
      params.serverId,
      body.name,
      body.type,
    );
  }

  @Get(':serverId/channels')
  async getAllChannels(
    @Param() params: GetChannelsParamDto,
  ): Promise<GetChannelsResponseDto[]> {
    return await this.channelService.getAllChannels(params.serverId);
  }
}
