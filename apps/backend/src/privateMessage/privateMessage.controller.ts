import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
} from '@nestjs/common';
import { PrivateMessageService } from './privateMessage.service';
import { AddPrivateMessageDTO } from './dto/add-privateMessage.dto';
import { GetPrivateMessageDTO } from './dto/get-privateMessage.dto';
import {
  UpdatePrivateMessageParamDto,
  UpdatePrivateMessageRequeteDto,
} from './dto/update-privateMessage.dto';

// Controller permettant la vérification des données avant le traitement
@Controller('messages/private')
export class PrivateMessageController {
  constructor(private readonly privateMessageService: PrivateMessageService) {}

  @Post()
  async addPrivateMessage(
    @Body() body: AddPrivateMessageDTO,
    @Req() req: Request,
  ) {
    return await this.privateMessageService.addPrivateMessage(
      (req as any).user.id,
      body,
    );
  }

  @Get(':receiverId')
  async getPrivateMessage(
    @Param() params: GetPrivateMessageDTO,
    @Req() req: Request,
  ) {
    return await this.privateMessageService.getPrivateMessage(
      (req as any).user.id,
      params.receiverId,
    );
  }

  @Patch(':id')
  async updatePrivateMessage(
    @Body() body: UpdatePrivateMessageRequeteDto,
    @Param() params: UpdatePrivateMessageParamDto,
  ) {
    const updatedMessage = await this.privateMessageService.updatePrivateMessage(
    params.id,
    body.message
  );

  // Return the updated message (so frontend has the correct id)
  return updatedMessage;
  }

  @Delete(":messageId")
  async deletePrivateMessage(
    @Body() body: GetPrivateMessageDTO,
    @Req() req: Request,
  ) {
    await this.privateMessageService.deletePrivateMessage(body.messageId);
  }
}
