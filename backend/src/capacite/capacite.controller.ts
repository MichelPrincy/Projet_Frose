import { Controller, Get, Patch, Param, Body } from '@nestjs/common';
import { CapaciteService } from './capacite.service';

@Controller('capacite')
export class CapaciteController {
  constructor(private readonly service: CapaciteService) {}

  @Get()
  async getAll() {
    return await this.service.findAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: number) {
    return await this.service.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: number, @Body() body: any) {
    return await this.service.update(id, body);
  }
}
