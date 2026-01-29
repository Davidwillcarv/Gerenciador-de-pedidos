import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { MiddlewererModule } from 'src/middlewerer/middlewerer.module';

@Module({
  controllers: [ProductController],
  providers: [ProductService], 
  imports: [MiddlewererModule],
})
export class ProductModule {}
