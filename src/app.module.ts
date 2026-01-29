import { Module } from '@nestjs/common';
import { ProductModule } from './product/product.module';
import { PrismaModule } from './prisma/prisma.module';
import { OrderModule } from './order/order.module';
import { MiddlewererModule } from './middlewerer/middlewerer.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [PrismaModule, ProductModule, OrderModule, MiddlewererModule, AuthModule],
})
export class AppModule {}
