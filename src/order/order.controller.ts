import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { OrderService } from './order.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order } from '@prisma/client';
import { MiddlewererService } from '../middlewerer/middlewerer.service';

@ApiTags('order')
@Controller('order')
@UseGuards(JwtAuthGuard)
export class OrderController {
  constructor(
    private readonly orderService: OrderService,
    private readonly middlewererService: MiddlewererService,
  ) {}

  @Post('/create-Order')
  @ApiOperation({ summary: 'Criar um novo pedido' })
  @ApiResponse({ status: 201, description: 'Pedido criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async createOrder(
    @Body() dto: CreateOrderDto,
    @Request() req,
  ): Promise<Order> {
    return this.orderService.createOrder(dto, req.user.userId);
  }

  @Get('/get-All-Orders')
  @ApiOperation({ summary: 'Buscar todos os pedidos do usuário autenticado' })
  @ApiResponse({
    status: 200,
    description: 'Lista de pedidos retornada com sucesso',
  })
  async getAllOrders(@Request() req): Promise<Order[]> {
    return await this.orderService.getAllOrders(req.user.userId);
  }

  @Get('/get-Order-By-Id/:id')
  @ApiOperation({
    summary: 'Buscar pedido por ID (apenas do usuário autenticado)',
  })
  @ApiParam({ name: 'id', description: 'ID do pedido', example: 1 })
  @ApiResponse({ status: 200, description: 'Pedido encontrado' })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado' })
  async getOrderById(@Param('id') id: string, @Request() req): Promise<Order> {
    return await this.orderService.getOrderById(+id, req.user.userId);
  }

  @Patch('/update-Order-By-Id/:id')
  @ApiOperation({ summary: 'Atualizar pedido por ID' })
  @ApiParam({ name: 'id', description: 'ID do pedido', example: 1 })
  @ApiResponse({ status: 200, description: 'Pedido atualizado com sucesso' })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado' })
  async updateOrderById(
    @Param('id') id: string,
    @Body() dto: UpdateOrderDto,
    @Request() req,
  ): Promise<Order> {
    return this.orderService.updateOrderById(+id, dto, req.user.userId);
  }

  @Delete('/soft-Deleted-Order/:id')
  @ApiOperation({ summary: 'Excluir pedido (soft delete)' })
  @ApiParam({ name: 'id', description: 'ID do pedido', example: 1 })
  @ApiResponse({ status: 200, description: 'Pedido excluído com sucesso' })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado' })
  async softDeletedOrder(
    @Param('id') id: string,
    @Request() req,
  ): Promise<Order> {
    return await this.orderService.softDeletedOrder(+id, req.user.userId);
  }
}
