import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { EtudiantService } from './etudiant.service';

@Controller('etudiants')
export class EtudiantController {
  constructor(private readonly service: EtudiantService) {}

  @Post()
  async create(@Body() body: any) {
    return await this.service.create(body);
  }

  @Get()
  async findAll() {
    return await this.service.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return await this.service.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: number, @Body() body: any) {
    return await this.service.update(id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.service.remove(id);
  }
}
