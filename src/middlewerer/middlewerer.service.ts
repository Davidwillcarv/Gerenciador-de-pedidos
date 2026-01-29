import { Injectable } from '@nestjs/common';
import { CreateMiddlewererDto } from './dto/create-middlewerer.dto';
import { UpdateMiddlewererDto } from './dto/update-middlewerer.dto';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class MiddlewererService {
  constructor(private readonly prisma: PrismaService) {}

  async createLog(Dto: CreateMiddlewererDto) {
    return await this.prisma.routeLog.create({
      data: {
        method: Dto.method,
        route: Dto.route, 
        path: Dto.path, 
        statusCode: Dto.statusCode, 
        duration: Dto.duration, 
        body: Dto.body ? JSON.stringify(Dto.body) : null,
      },
    });
  }   

  async findAllId(id: number) {
    return await this.prisma.routeLog.findMany({
      where: { id: id },
    });
  }

  async findOne(id: number) {
    return await this.prisma.routeLog.findUnique({
      where: { id: id },
    });
  }

  update(id: number, updateMiddlewererDto: UpdateMiddlewererDto) {
    return `This action updates a #${id} middlewerer`;
  }

  remove(id: number) {
    return `This action removes a #${id} middlewerer`;
  }
}
