import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RouteLogService {
  constructor(private readonly prisma: PrismaService) {}

  async log(method: string, route: string, body?: any) {
    await this.prisma.routeLog?.create({
      data: {
        method,
        route,
        body: body ? JSON.stringify(body) : null,
        path: route, 
        statusCode: 200, 
        duration: '', 
      },
    });
  }
}
