import { Test, TestingModule } from '@nestjs/testing';
import { MiddlewererController } from './middlewerer.controller';
import { MiddlewererService } from './middlewerer.service';
import { PrismaService } from '../prisma/prisma.service';

describe('MiddlewererController', () => {
  let controller: MiddlewererController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MiddlewererController],
      providers: [MiddlewererService, { provide: PrismaService, useValue: {} }],
    }).compile();

    controller = module.get<MiddlewererController>(MiddlewererController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
