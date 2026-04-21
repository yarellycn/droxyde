import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Patch,
  Req,
} from '@nestjs/common';
import { AddMessageBodyDto, AddMessageParamDto } from './dto/add-message.dto';
import {
  GetMessagesParamDto,
  GetMessagesResponseDto,
} from './dto/get-messages.dto';
import { DeleteMessageParamDto } from './dto/delete-message.dto';
import { MessageService } from './message.service';
import type { AuthenticatedRequest } from '@repo/types';
import {
  UpdateMessageParamDto,
  UpdateMessageRequeteDto,
} from './dto/update-message.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Patch(':id')
  async updateMessage(
    @Body() body: UpdateMessageRequeteDto,
    @Param() params: UpdateMessageParamDto,
  ) {
    const updatedMessage = await this.messageService.updateMessage(
      params.id,
      body.message,
    );
    return updatedMessage;
  }

  @Delete(':id')
  async deleteMessage(@Param() params: DeleteMessageParamDto) {
    await this.messageService.deleteMessage(params.id);
  }
}

@Controller('channels')
export class MessageChannelsController {
  constructor(private readonly messageService: MessageService) {}

  @Post(':channelId/messages')
  async addMessage(
    @Body() body: AddMessageBodyDto,
    @Param() params: AddMessageParamDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.messageService.addMessage(
      params.channelId,
      req.user.id,
      body.message,
      body.name,
    );
  }

  @Get(':id/messages')
  async getAllMessages(
    @Param() params: GetMessagesParamDto,
  ): Promise<GetMessagesResponseDto[]> {
    return this.messageService.getAllMessages(params.id);
  }
}
