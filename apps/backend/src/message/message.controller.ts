import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { AddMessageBodyDto, AddMessageParamDto } from './dto/add-message.dto';
import {
  GetMessagesParamDto,
  GetMessagesResponseDto,
} from './dto/get-messages.dto';
import { DeleteMessageParamDto } from './dto/delete-message.dto';
import { MessageService } from './message.service';
import type { AuthenticatedRequest } from '@shared-types/index';

// Controller permettant la vérification des données avant le traitement

@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Delete(':id')
  async deleteMessage(@Param() params: DeleteMessageParamDto) {
    await this.messageService.deleteMessage(params.id);
  }
}

@Controller('channels')
export class MessageChannelsController {
  constructor(private readonly messageService: MessageService) {}

  @Post(':id/messages')
  async addMessage(
    @Body() body: AddMessageBodyDto,
    @Param() params: AddMessageParamDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.messageService.addMessage(params.id, req.user.id, body);
  }

  @Get(':id/messages')
  async getAllMessages(
    @Param() params: GetMessagesParamDto,
  ): Promise<GetMessagesResponseDto[]> {
    return this.messageService.getAllMessages(params.id);
  }
}
