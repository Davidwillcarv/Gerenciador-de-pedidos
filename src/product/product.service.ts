import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Product } from '@prisma/client';
import { MiddlewererService } from '../middlewerer/middlewerer.service';
import { ProductResponseDto } from './dto/product-response.dto';

@Injectable()
export class ProductService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly middlewererService: MiddlewererService,
  ) {}
  async createProduct(dto: CreateProductDto): Promise<Product> {
    const result = await this.prisma.product.create({ data: dto });
    await this.middlewererService.createLog({
      method: 'POST',
      path: '/product',
      statusCode: 201,
      duration: '50ms',
      route: '/product',
      body: JSON.stringify(result),
    });
    return result;
  }

  async getAllProducts(): Promise<Product[]> {
    return await this.prisma.product.findMany({});
  }

  async getProductByName(name: string): Promise<Product[]> {
    const result = await this.prisma.product.findMany({
      where: {
        name: {
          contains: name,
        },
      },
    });
    await this.middlewererService.createLog({
      method: 'GET',
      path: `/product/by-name/${name}`,
      statusCode: 200,
      duration: '50ms',
      route: `/product/by-name/${name}`,
      body: JSON.stringify(result),
    });
    return result;
  }

  async updateProductById(id: number, dto: UpdateProductDto): Promise<Product> {
    const result = await this.prisma.product.update({
      where: { id },
      data: dto,
    });
    await this.middlewererService.createLog({
      method: 'PATCH',
      path: `/product/update-Product-By-Id/${id}`,
      statusCode: 200,
      duration: '50ms',
      route: `/product/update-Product-By-Id/${id}`,
      body: JSON.stringify(result),
    });
    return result;
  }

  async softDeletedProduct(id: number): Promise<Product> {
    const result = await this.prisma.product.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
    await this.middlewererService.createLog({
      method: 'DELETE',
      path: `/product/soft-Deleted-Product/${id}`,
      statusCode: 200,
      duration: '50ms',
      route: `/product/soft-Deleted-Product/${id}`,
      body: JSON.stringify(result),
    });
    return result;
  }
}
