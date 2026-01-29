import { Test, TestingModule } from '@nestjs/testing';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ExecutionContext } from '@nestjs/common';

describe('ProductController', () => {
  let controller: ProductController;
  let service: ProductService;

  const mockProductService = {
    createProduct: jest.fn().mockResolvedValue({
      id: 1,
      name: 'Notebook',
      description: 'desc',
      category: 'cat',
      price: 100,
      quantity: 1,
      createdAt: new Date(),
      deletedAt: null,
    }),
    getAllProducts: jest.fn().mockResolvedValue([]),
    getProductByName: jest.fn().mockResolvedValue([]),
    updateProductById: jest.fn().mockResolvedValue({ id: 1 }),
    softDeletedProduct: jest.fn().mockResolvedValue({ id: 1 }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductController],
      providers: [{ provide: ProductService, useValue: mockProductService }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: (context: ExecutionContext) => true })
      .compile();

    controller = module.get<ProductController>(ProductController);
    service = module.get<ProductService>(ProductService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a product', async () => {
    const dto = {
      name: 'Notebook',
      description: 'desc',
      category: 'cat',
      price: 100,
      quantity: 1,
    };
    expect(await controller.createProduct(dto as any)).toHaveProperty('id');
    expect(service.createProduct).toHaveBeenCalledWith(dto);
  });

  it('should get all products', async () => {
    expect(await controller.getAllProducts()).toEqual([]);
    expect(service.getAllProducts).toHaveBeenCalled();
  });

  it('should get product by name', async () => {
    expect(await controller.getProductByName('Notebook')).toEqual([]);
    expect(service.getProductByName).toHaveBeenCalledWith('Notebook');
  });

  it('should update product by id', async () => {
    const dto = { name: 'Updated' };
    expect(await controller.updateProductById('1', dto as any)).toHaveProperty(
      'id',
    );
    expect(service.updateProductById).toHaveBeenCalledWith(1, dto);
  });

  it('should soft delete product', async () => {
    expect(await controller.softDeletedProduct('1')).toHaveProperty('id');
    expect(service.softDeletedProduct).toHaveBeenCalledWith(1);
  });
});
