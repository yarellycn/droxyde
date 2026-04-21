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
import type { AuthenticatedRequest } from '@repo/types';

// Controller permettant la vérification des données avant le traitement
@Controller('messages/private')
export class PrivateMessageController {
  constructor(private readonly privateMessageService: PrivateMessageService) {}

  @Post(':receiverId')
  async addPrivateMessage(
    @Param() params: AddPrivateMessageDTO,
    @Body() body: AddPrivateMessageDTO,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.privateMessageService.addPrivateMessage(
      req.user.id,
      params.receiverId,
      body.message,
      body.name,
    );
  }

  @Get(':receiverId')
  async getPrivateMessage(
    @Param() params: GetPrivateMessageDTO,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.privateMessageService.getPrivateMessage(
      req.user.id,
      params.receiverId,
    );
  }

  @Patch(':id')
  async updatePrivateMessage(
    @Body() body: UpdatePrivateMessageRequeteDto,
    @Param() params: UpdatePrivateMessageParamDto,
  ) {
    const updatedMessage =
      await this.privateMessageService.updatePrivateMessage(
        params.id,
        body.message,
      );

    // Return the updated message (so frontend has the correct id)
    return updatedMessage;
  }

  @Delete(':messageId')
  async deletePrivateMessage(@Param('messageId') messageId: string) {
    await this.privateMessageService.deletePrivateMessage(messageId);
  }
}
