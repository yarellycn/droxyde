import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { NotifyService } from './notify.service';
import { DeleteNotifyDTO } from './dto/delete-notify.dto';
import { AddNotifyBodyDTO } from './dto/add-notify.dto';
import type { AuthenticatedRequest } from '@shared-types/index';

@Controller('notify')
export class NotifyController {
  constructor(private readonly notifyService: NotifyService) {}

  @Post()
  async addNotify(
    @Body() body: AddNotifyBodyDTO,
    @Req() req: AuthenticatedRequest,
  ) {
    await this.notifyService.addNotification(req.user.id, body.id, body.type);
  }

  @Get()
  async getAllNotifications() {
    return await this.notifyService.getAllNotifications();
  }

  @Get('type/:type')
  async getUserTypeNotifications(
    @Param() params: AddNotifyBodyDTO,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.notifyService.getUserTypeNotifications(
      req.user.id,
      params.type,
    );
  }

  @Delete(':id')
  async deleteNotification(@Param() params: DeleteNotifyDTO) {
    await this.notifyService.deleteNotification(params.id);
  }
}
