import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { PrismaService } from '../prisma/prisma.service';
import { MiddlewererService } from '../middlewerer/middlewerer.service';

@Injectable()
export class OrderService {
  constructor(
    private prisma: PrismaService,
    private middlewererService: MiddlewererService,
  ) {}

  async createOrder(dto: CreateOrderDto, userId: number) {
    const { items, status } = dto;

    const productIds = items.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: {
        id: { in: productIds },
        deletedAt: null,
      },
    });

    if (products.length !== productIds.length) {
      const foundIds = products.map((p) => p.id);
      const missingIds = productIds.filter((id) => !foundIds.includes(id));

      const deletedProducts = await this.prisma.product.findMany({
        where: {
          id: { in: missingIds },
          deletedAt: { not: null },
        },
      });

      if (deletedProducts.length > 0) {
        throw new BadRequestException(
          `Os seguintes produtos foram deletados e não podem ser adicionados ao pedido: ${deletedProducts.map((p) => p.name).join(', ')}`,
        );
      }

      throw new NotFoundException(
        `Produtos não encontrados: ${missingIds.join(', ')}`,
      );
    }

    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        throw new NotFoundException(
          `Produto #${item.productId} não encontrado`,
        );
      }
      if (product.quantity < item.quantity) {
        throw new BadRequestException(
          `Produto "${product.name}" não possui quantidade suficiente. Disponível: ${product.quantity}, Solicitado: ${item.quantity}`,
        );
      }
    }

    let totalPedido = 0;
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        throw new NotFoundException(
          `Produto #${item.productId} não encontrado`,
        );
      }
      totalPedido += product.price * item.quantity;
    }

    const order = await this.prisma.order.create({
      data: {
        total_pedido: totalPedido,
        status: status || 'Pendente',
        userId,
        item: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        },
      },
      include: {
        item: {
          include: {
            produto: true,
          },
        },
      },
    });

    for (const item of items) {
      await this.prisma.product.update({
        where: { id: item.productId },
        data: {
          quantity: {
            decrement: item.quantity,
          },
        },
      });
    }

    await this.middlewererService.createLog({
      method: 'POST',
      path: '/order',
      statusCode: 201,
      duration: '50ms',
      route: '/order',
      body: JSON.stringify(order),
    });
    return order;
  }

  async getAllOrders(userId: number) {
    const result = await this.prisma.order.findMany({
      where: {
        deletedAt: null,
        userId,
      },
      include: {
        item: {
          include: {
            produto: true,
          },
        },
      },
    });
    await this.middlewererService.createLog({
      method: 'GET',
      path: '/order/get-All-Orders',
      statusCode: 200,
      duration: '50ms',
      route: '/order/get-All-Orders',
      body: JSON.stringify(result),
    });
    return result;
  }

  async getOrderById(id: number, userId: number) {
    const order = await this.prisma.order.findFirst({
      where: {
        id,
        userId,
        deletedAt: null,
      },
      include: {
        item: {
          include: {
            produto: true,
          },
        },
      },
    });

    if (!order) {
      throw new NotFoundException(`Pedido #${id} não encontrado`);
    }

    await this.middlewererService.createLog({
      method: 'GET',
      path: `/order/get-Order-By-Id/${id}`,
      statusCode: 200,
      duration: '50ms',
      route: `/order/get-Order-By-Id/${id}`,
      body: JSON.stringify(order),
    });
    return order;
  }

  async updateOrderById(id: number, dto: UpdateOrderDto, userId: number) {
    await this.getOrderById(id, userId);
    const result = await this.prisma.order.update({
      where: { id },
      data: {
        status: dto.status,
      },
      include: {
        item: {
          include: {
            produto: true,
          },
        },
      },
    });
    await this.middlewererService.createLog({
      method: 'PATCH',
      path: `/order/update-Order-By-Id/${id}`,
      statusCode: 200,
      duration: '50ms',
      route: `/order/update-Order-By-Id/${id}`,
      body: JSON.stringify(result),
    });
    return result;
  }

  async softDeletedOrder(id: number, userId: number) {
    await this.getOrderById(id, userId);
    const result = await this.prisma.order.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
    await this.middlewererService.createLog({
      method: 'DELETE',
      path: `/order/soft-Deleted-Order/${id}`,
      statusCode: 200,
      duration: '50ms',
      route: `/order/soft-Deleted-Order/${id}`,
      body: JSON.stringify(result),
    });
    return result;
  }
}
