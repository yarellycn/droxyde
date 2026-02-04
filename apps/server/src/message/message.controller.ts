import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from '@nestjs/common';
import { AddMessageBodyDto, AddMessageParamDto } from './dto/add-message.dto';
import { GetMessagesParamDto, GetMessagesResponseDto } from './dto/get-messages.dto';
import { MessageService } from './message.service';
import { DeleteMessageParamDto } from './dto/delete-message.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Delete(":id")
  async deleteMessage(@Param() params: DeleteMessageParamDto) {
    this.messageService.deleteMessage(params.id);
  }
}

@Controller('channels')
export class MessageChannelsController {
  constructor(private readonly messageService: MessageService) {}

  @Post(':id/messages')
  async addMessage(
    @Body() body: AddMessageBodyDto, 
    @Param() params: AddMessageParamDto,
    @Req() req: Request    
  ) {
    this.messageService.addMessage(params.id, (req as any).user.id, body);
  }
  
  @Get(':id/messages')
  async getAllMessages(@Param() params: GetMessagesParamDto): Promise<GetMessagesResponseDto[]> {
    return this.messageService.getAllMessages(params.channelId);
  }
}