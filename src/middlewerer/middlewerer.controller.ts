import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MiddlewererService } from './middlewerer.service';
import { CreateMiddlewererDto } from './dto/create-middlewerer.dto';
import { UpdateMiddlewererDto } from './dto/update-middlewerer.dto';
import { PrismaService } from '../prisma/prisma.service';

@Controller('middlewerer')
export class MiddlewererController {
  constructor(private readonly middlewererService: MiddlewererService, private readonly prisma: PrismaService) {}

  @Post('/create-log')
  async createLog(@Body() Dto: CreateMiddlewererDto) {
    return await this.middlewererService.createLog(Dto);
  }

  @Get('/find-id/:id')
  async findAllId(@Param('id') id: number) {
    return await this.middlewererService.findAllId(id);
  }

  @Get('/find-by-id/:id')
  async findOne(@Param('id') id: number) {
    return await this.middlewererService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMiddlewererDto: UpdateMiddlewererDto) {
    return this.middlewererService.update(+id, updateMiddlewererDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.middlewererService.remove(+id);
  }
}
