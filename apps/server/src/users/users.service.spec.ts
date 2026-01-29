import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';

//FICHIER DE TESTS UNITAIRES pour UsersService


//Tout ce qui est dans describe() concerne UsersService
describe('UsersService', () => {
  let service: UsersService;

//beforeEach() = Fonction exécutée AVANT CHAQUE test
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();
    
//On déclare qu'on veut tester UsersService

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
