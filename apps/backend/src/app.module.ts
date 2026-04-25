import { Module } from '@nestjs/common';
import { auth } from './auth';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { UserController, UsersController } from './user/user.controller';
import { UserService } from './user/user.service';
import { PrismaService } from './prisma/prisma.service';
import { ServerService } from './server/server.service';
import {
  ServerController,
  ServersController,
} from './server/server.controller';
import {
  ChannelController,
  ChannelServerController,
} from './channel/channel.controller';
import { ChannelService } from './channel/channel.service';
import { MessageService } from './message/message.service';
import {
  MessageChannelsController,
  MessageController,
} from './message/message.controller';
import { CategoryController } from './category/category.controller';
import { CategoryService } from './category/category.service';
import { ChatGateway } from './service/socket';
import { NotifyController } from './notify/notify.controller';
import { NotifyService } from './notify/notify.service';
import { PrivateMessageController } from './privateMessage/privateMessage.controller';
import { PrivateMessageService } from './privateMessage/privateMessage.service';
import { InviteLinkService } from './invite/invite.service';
import { InviteLinkController } from './invite/invite.controller';
import { RoleController, RolesController } from './role/role.controller';
import { RoleService } from './role/role.service';
import { ScheduleModule } from '@nestjs/schedule';
import { BanController } from './ban/ban.controller';
import { BanService } from './ban/ban.service';
import { TypingService } from './service/typing';
import { FilesModule } from './files/files.module';
import { ReactionController } from './reaction/reaction.controller';
import { ReactionService } from './reaction/reaction.service';
import { PrivateReactionController } from './reaction/privateReaction.controller';
import { PrivateReactionService } from './reaction/privateReaction.service';
import { ReputationController } from './reputation/reputation.controller';
import { ReputationService } from './reputation/reputation.service';

@Module({
  imports: [
    AuthModule.forRoot({ auth }),
    ScheduleModule.forRoot(),
    FilesModule,
  ],
  controllers: [
    AppController,
    InviteLinkController,
    PrivateMessageController,
    NotifyController,
    UserController,
    UsersController,
    ServerController,
    ServersController,
    ChannelController,
    ChannelServerController,
    MessageChannelsController,
    MessageController,
    CategoryController,
    RolesController,
    RoleController,
    BanController,
    ReactionController,
    PrivateReactionController,
    ReputationController,
  ],
  providers: [
    AppService,
    InviteLinkService,
    PrivateMessageService,
    NotifyService,
    UserService,
    ServerService,
    ChannelService,
    MessageService,
    CategoryService,
    PrismaService,
    ChatGateway,
    RoleService,
    BanService,
    TypingService,
    ReactionService,
    PrivateReactionService,
    ReputationService,
  ],
})
export class AppModule {}
