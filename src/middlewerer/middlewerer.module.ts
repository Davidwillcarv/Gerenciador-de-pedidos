import { Module } from '@nestjs/common';

import { MiddlewererService } from './middlewerer.service';
import { MiddlewererController } from './middlewerer.controller';
import { RouteLogService } from './route-log.service';
import { ResponseLogInterceptor } from './response-log.interceptor';
import { PrismaService } from '../prisma/prisma.service';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  controllers: [MiddlewererController],
  providers: [
    MiddlewererService,
    PrismaService,
    RouteLogService,
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseLogInterceptor,
    },
  ],
  exports: [MiddlewererService],
})
export class MiddlewererModule {}
