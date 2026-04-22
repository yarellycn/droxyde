import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  ForbiddenException,
  BadRequestException,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ServerService } from './server.service';
import {
  GetAllServersResponseDto,
  GetUsersFromServer,
} from './dto/get-servers.dto';
import { GetServerResponseDto } from './dto/get-server.dto';
import {
  UpdateServerParamDto,
  UpdateServerRequeteDto,
} from './dto/update-server.dto';
import { AddServerRequeteDto } from './dto/add-servers.dto';
import { GetServerForUser } from './dto/get-ServerForUser2.dto';
import { AddUserToServerRequeteDto } from './dto/add-UserToServerRequeteDto.dto';
import { GetUsersToServerResponseDto } from './dto/get-usersToServer.dto';
import { DeleteServerParamDto } from './dto/delete-servers.dto';
import type { AuthenticatedRequest } from '@repo/types';
import { ParamRoleDto } from 'src/role/dto/add-role.dto';
import { UserService } from 'src/user/user.service';
import { ChannelService } from 'src/channel/channel.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

// Controller permettant la vérification des données avant le traitement

@Controller('server')
export class ServerController {
  constructor(private readonly serverService: ServerService) {}

  @Get(':id')
  async getServer(
    @Param() params: GetServerResponseDto,
  ): Promise<GetServerResponseDto | null> {
    return await this.serverService.getServer(params);
  }
}

@Controller('servers')
export class ServersController {
  constructor(
    private readonly serverService: ServerService,
    private readonly userService: UserService,
    private readonly channelService: ChannelService,
  ) {}

  // Intercepte et valide les images pour ensuite les sauvegarder (local)
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/servers-icons',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
          return callback(
            new BadRequestException('Format de fichier non supporté'),
            false,
          );
        }
        callback(null, true);
      },
    }),
  )
  async addServer(
    @Body() body: AddServerRequeteDto,
    @Req() req: AuthenticatedRequest,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    // On prépare l'URL de l'image si un fichier a été uploadé
    const imageUrl = file ? `/static/servers-icons/${file.filename}` : null;

    // On passe le nom, la description et l'imageUrl au service
    const serverData = await this.serverService.addServer(
      body.name,
      body.description,
      imageUrl,
    );

    // Création du channel par défaut
    await this.channelService.addChannel(serverData.id, 'Welcome', true);

    // Ajout du créateur au serveur
    const server = await this.serverService.addUserToServer(
      serverData.id,
      req.user.id,
    );

    return server;
  }

  @Get()
  async getUserServers(
    @Req() req: AuthenticatedRequest,
  ): Promise<GetServerForUser[]> {
    return await this.serverService.getUserServers(req.user.id);
  }

  @Get(':serverId/users')
  async getUsersFromServer(@Param() params: GetUsersFromServer) {
    return await this.serverService.getUsersFromServer(params.serverId);
  }

  @Get('last')
  async getLastServer() {
    return await this.serverService.getLastServer();
  }

  @Get('all')
  async getAllServers(): Promise<GetAllServersResponseDto[]> {
    return await this.serverService.getAllServer();
  }

  @Patch(':id')
  async updateServer(
    @Body() body: Partial<UpdateServerRequeteDto>,
    @Param() params: UpdateServerParamDto,
  ) {
    return await this.serverService.updateServer(params.id, body);
  }

  @Delete(':id')
  async deleteServer(@Param() params: DeleteServerParamDto) {
    await this.serverService.deleteServer(params.id);
    return { success: true };
  }

  @Post(':serverId/join')
  async addUserToServer(
    @Param() params: AddUserToServerRequeteDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.serverService.addUserToServer(
      params.serverId,
      req.user.id,
    );
  }

  @Post(':serverId/leave')
  async removeUserFromServer(
    @Param() params: AddUserToServerRequeteDto,
    @Req() req: AuthenticatedRequest,
  ) {
    const roleList = await this.serverService.getRolesOfServer(params.serverId);

    for (const prev of roleList) {
      for (const prv of prev.roles) {
        await this.userService.unassign(req.user.id, prv.id);
      }
    }

    return await this.serverService.removeUserFromServer(
      params.serverId,
      req.user.id,
    );
  }

  @Get('/roles/:serverId')
  async getRolesOfServer(@Param() params: ParamRoleDto) {
    return this.serverService.getRolesOfServer(params.serverId);
  }

  @Get(':id')
  async getUsersToServer(
    @Param() params: GetUsersToServerResponseDto,
  ): Promise<GetUsersToServerResponseDto | null> {
    return await this.serverService.getUsersToServer(params.id);
  }

  @Get(':id/access')
  async checkServerAccess(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    const hasAccess = await this.serverService.userHasAccessToServer(
      id,
      req.user.id,
    );

    if (!hasAccess) {
      throw new ForbiddenException('You are not a member of this server');
    }

    return { access: true };
  }
}
