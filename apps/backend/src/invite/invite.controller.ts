import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AddInviteBodyDto } from './dto/add-invite.dto';
import { InviteLinkService } from './invite.service';

@Controller('invite')
export class InviteLinkController {
  constructor(private readonly inviteLinkService: InviteLinkService) {}

  @Get(':link')
  async createToken(@Param() params: AddInviteBodyDto) {
    return await this.inviteLinkService.createToken(params.link);
  }

  @Get('token/:token')
  async findServer(@Param() params: AddInviteBodyDto) {
    return await this.inviteLinkService.findServer(params.token);
  }

  @Post('resolve')
  async resolveInvite(@Body() body: AddInviteBodyDto) {
    return await this.inviteLinkService.inviteResolve(body.token);
  }
}
