import { Controller, Get, NotFoundException, Param, Req } from '@nestjs/common';
import { AddInviteBodyDto } from './dto/add-invite.dto';
import { InviteLinkService } from './invite.service';
import { ServerService } from 'src/server/server.service';

@Controller('invite')
export class InviteLinkController {
  constructor(
    private readonly inviteLinkService: InviteLinkService,
    private readonly serverService: ServerService,
  ) {}

  @Get(':link')
  async createToken(@Param() params: AddInviteBodyDto) {
    return this.inviteLinkService.createToken(params.link);
  }

  @Get('token/:token')
  async findServer(
    @Param() params: AddInviteBodyDto,
    @Req() req: Request,
  ) {
    const serverId = await this.inviteLinkService.findServer(params.token);
    if(serverId == null) return;
    this.serverService.addUserToServer(serverId.link, (req as any).user.id);

    return serverId;
  }
}