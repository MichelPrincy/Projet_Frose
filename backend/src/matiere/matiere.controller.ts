import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
} from '@nestjs/common';
import { MatiereService } from './matiere.service';
import { CreateMatiereDto, UpdateMatiereDto } from './dto/create-matiere.dto';

@Controller('matieres')
export class MatiereController {
  constructor(private readonly service: MatiereService) {}

  @Post()
  async create(@Body() createMatiereDto: CreateMatiereDto) {
    return await this.service.create(createMatiereDto);
  }

  @Get()
  async findAll() {
    return await this.service.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.service.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMatiereDto: UpdateMatiereDto,
  ) {
    return await this.service.update(id, updateMatiereDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.service.remove(id);
  }
}
