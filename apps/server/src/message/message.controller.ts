import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AddMessageRequeteDto } from './dto/add-message.dto';
import { GetMessagesResponseDto } from './dto/get-messages.dto';
import { UpdateMessageRequeteDto } from './dto/update-message.dto';
import { MessageService } from './message.service';
import { DeleteMessageRequeteDto } from './dto/delete-message.dto';
import { GetMessageResponseDto } from './dto/get-message.dto';

// Controller permettant la vérification des données avant le traitement

@Controller('message')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  async addMessage(@Body() addMessageDto: AddMessageRequeteDto) {
    this.messageService.addMessage(addMessageDto);
  }
  
  @Get()
  async getAllMessages(): Promise<GetMessagesResponseDto[]> {
    return this.messageService.getAllMessages();
  }
  
  @Get(':id')
  async getMessage(@Param(':id') id: string): Promise<GetMessageResponseDto | null> {
    return this.messageService.getMessage(id);
  }

  @Patch(':id')
  async updateMessage(
    @Param(':id') id: string,
    @Body() data: Partial<UpdateMessageRequeteDto>,
  ) {
    this.messageService.updateMessage(id, data);
  }

  @Delete(":id")
  async deleteMessage(@Param(':id') deleteMessageDto: DeleteMessageRequeteDto) {
    this.messageService.deleteMessage(deleteMessageDto);
  }
}