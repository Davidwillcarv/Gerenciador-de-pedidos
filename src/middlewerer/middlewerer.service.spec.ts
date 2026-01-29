import { Test, TestingModule } from '@nestjs/testing';
import { MiddlewererService } from './middlewerer.service';

describe('MiddlewererService', () => {
  let service: MiddlewererService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MiddlewererService,
        {
          provide: require('../prisma/prisma.service').PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<MiddlewererService>(MiddlewererService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
