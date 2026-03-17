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

@Controller('notify')
export class NotifyController {
  constructor(private readonly notifyService: NotifyService) {}

  @Post()
  async addNotify(@Body() body: AddNotifyBodyDTO, @Req() req: Request) {
    await this.notifyService.addNotification(
      (req as any).user.id,
      body.id,
      body.type,
    );
  }

  @Get()
  async getAllNotifications() {
    return await this.notifyService.getAllNotifications();
  }

  @Get('type/:type')
  async getUserTypeNotifications(
    @Param() params: AddNotifyBodyDTO,
    @Req() req: Request,
  ) {
    return await this.notifyService.getUserTypeNotifications(
      (req as any).user.id,
      params.type,
    );
  }

  @Delete(':id')
  async deleteNotification(@Param() params: DeleteNotifyDTO) {
    await this.notifyService.deleteNotification(params.id);
  }
}
