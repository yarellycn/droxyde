import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

//CONTROLLER PRINCIPAL de l'application qui gère les routes de base.
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getUsers(): string {
    return this.appService.getHello();
  }
}
