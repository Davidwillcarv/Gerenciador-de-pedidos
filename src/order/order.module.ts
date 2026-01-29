import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { MiddlewererModule } from 'src/middlewerer/middlewerer.module';

@Module({
  imports: [PrismaModule, MiddlewererModule],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}
